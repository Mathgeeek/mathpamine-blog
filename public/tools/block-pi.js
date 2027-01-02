(function(){
var box=document.getElementById('tool-block-pi'),seen=false;
if(!box)return;
var $=function(s){return box.querySelector(s)};
function used(){if(!seen){seen=true;if(window.gtag)window.gtag('event','tool_use',{tool:'block_pi'})}}

var tr=$('[data-track]'),cc=$('[data-circle]'),g=tr.getContext('2d'),h=cc.getContext('2d');
var masses=[1,10,100,10000,1000000],label={1:'1kg',10:'10kg',100:'100kg',10000:'1만 kg',1000000:'100만 kg'},found={};
var W1=50,WALL=30,m,x1,x2,v1,v2,n,w2,trail,running=false,raf=0,last=0;
$('[data-mass]').innerHTML=masses.map(function(k){return '<button type="button" data-m="'+k+'" aria-pressed="false">'+label[k]+'</button>'}).join('');
function init(mass){
  cancelAnimationFrame(raf);running=false;m=mass;x1=150;x2=330;v1=0;v2=-1;n=0;
  w2={1:50,10:70,100:90,10000:115,1000000:140}[m];trail=[point()];
  box.querySelectorAll('[data-m]').forEach(function(b){b.setAttribute('aria-pressed',+b.dataset.m===m)});
  $('[data-act="run"]').textContent='밀어 보기';draw();
}
function point(){return [v1,Math.sqrt(m)*v2]}
function done(){return v1>=0&&v2>=v1-1e-12}
function nextEvent(){
  var tb=v1>v2?(x2-x1-W1)/(v1-v2):Infinity,tw=v1<0?x1/-v1:Infinity;
  return tb<tw?{t:Math.max(0,tb),wall:false}:{t:Math.max(0,tw),wall:true};
}
function step(dt,cap){
  var hits=0;
  while(dt>0&&hits<cap){
    var e=done()?null:nextEvent();
    if(!e||e.t>dt){x1+=v1*dt;x2+=v2*dt;return}
    x1+=v1*e.t;x2+=v2*e.t;dt-=e.t;
    if(e.wall)v1=-v1;else{var u=v1,w=v2;v1=((1-m)*u+2*m*w)/(1+m);v2=((m-1)*w+2*u)/(1+m)}
    n++;hits++;trail.push(point());
  }
}
function block(x,w,c,t){g.fillStyle=c;var px=WALL+x;g.fillRect(px,230-w,w,w);g.fillStyle='#fff';g.font='bold 18px sans-serif';g.textAlign='center';g.fillText(t,px+w/2,230-w/2+6)}
function draw(){
  g.clearRect(0,0,600,300);
  g.fillStyle='#6b7079';g.fillRect(WALL-8,40,8,190);g.fillRect(WALL-8,230,600,3);
  block(Math.max(0,x1),W1,'#1f7a5a','1kg');block(Math.max(x2,x1+W1),w2,'#f0643c',label[m]);
  h.clearRect(0,0,400,300);
  var R=Math.sqrt(m),cx=200,cy=150,r=128,s=r/R;
  h.strokeStyle='#efe6dc';h.lineWidth=2;h.beginPath();h.arc(cx,cy,r,0,7);h.moveTo(cx-r-12,cy);h.lineTo(cx+r+12,cy);h.moveTo(cx,cy-r-12);h.lineTo(cx,cy+r+12);h.stroke();
  h.strokeStyle='rgba(240,100,60,'+(trail.length>200?.25:.8)+')';h.lineWidth=trail.length>200?.6:1.5;h.beginPath();
  trail.forEach(function(p,i){h[i?'lineTo':'moveTo'](cx+p[0]*s,cy-p[1]*s)});h.stroke();
  var p=trail[trail.length-1];h.fillStyle='#c2441f';h.beginPath();h.arc(cx+p[0]*s,cy-p[1]*s,6,0,7);h.fill();
  $('[data-count]').textContent=n.toLocaleString();
}
function score(){
  $('[data-score]').innerHTML=masses.map(function(k){return '<tr><th scope="row">'+label[k]+'</th><td>'+(found[k]?found[k].toLocaleString()+'번':'?')+'</td></tr>'}).join('');
}
function frame(now){
  var dt=Math.min(50,now-last);last=now;
  var total=Math.ceil(Math.PI*Math.sqrt(m));
  step(dt*0.11,Math.max(1,Math.ceil(total*dt/4000)));draw();
  if(done()&&(WALL+x2>620||x2>600)){
    running=false;found[m]=n;score();$('[data-act="run"]').textContent='다시 밀기';
    $('[data-msg]').textContent='모두 '+n.toLocaleString()+'번 부딪혔어요.'+(m===10?' 10배로는 31번이 되지 않네요.':m>=100?' 원주율 3.14159…의 앞자리와 같아요.':' 이제 100kg으로 해 보세요.');
    return;
  }
  raf=requestAnimationFrame(frame);
}
function start(){init(m);running=true;$('[data-act="run"]').textContent='처음부터';$('[data-msg]').textContent='세는 중이에요…';last=performance.now();raf=requestAnimationFrame(frame)}
box.addEventListener('click',function(e){
  var t=e.target.closest('button');if(!t)return;used();
  if(t.dataset.m){init(+t.dataset.m);$('[data-msg]').textContent='몇 번 부딪힐지 짐작해 보고 밀어 보세요.'}
  else if(t.dataset.act==='run')start();
});
score();init(1);
})();
