(function(){
var box=document.getElementById('tool-circle-cut'),seen=false;
if(!box)return;
var $=function(s){return box.querySelector(s)};
function used(){if(!seen){seen=true;if(window.gtag)window.gtag('event','tool_use',{tool:'circle_cut'})}}
function options(el,list,onPick){
  el.innerHTML=list.map(function(t,i){return '<button type="button" data-o="'+i+'" aria-pressed="false">'+t+'</button>'}).join('');
  var picked=null;
  el.onclick=function(e){var b=e.target.closest('[data-o]');if(!b)return;picked=list[+b.dataset.o];el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(onPick)onPick(picked)};
  return {get:function(){return picked},clear:function(){picked=null;el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',false)})}};
}
function said(g){return g?'당신의 답은 '+g+'. ':''}
function said(g){return g?'고른 답은 '+g+'. ':''}
var cv=$('[data-cv]'),g=cv.getContext('2d'),timer;
var ANG=[-97,-22,28,96,144,214],n=1;
var guess=options($('[data-opts]'),['30조각','31조각','32조각','64조각']);
function pts(){return ANG.slice(0,n).map(function(d){var t=d*Math.PI/180;return [300+270*Math.cos(t),300+270*Math.sin(t)]})}
/* 점마다 '각 선분의 어느 쪽인가'가 같으면 같은 조각이다 */
function regions(){
  var P=pts(),L=[],i,j,x,y,k;for(i=0;i<n;i++)for(j=i+1;j<n;j++)L.push([P[i],P[j]]);
  var img=g.createImageData(600,600),R={},list=[];
  for(y=0;y<600;y++)for(x=0;x<600;x++){
    if((x-300)*(x-300)+(y-300)*(y-300)>270*270)continue;
    var key=0;for(k=0;k<L.length;k++){var a=L[k][0],b=L[k][1];if((b[0]-a[0])*(y-a[1])-(b[1]-a[1])*(x-a[0])>0)key|=1<<k}
    var r=R[key];if(!r){r=R[key]={c:0,x:0,y:0,px:[]};list.push(r)}
    r.c++;r.x+=x;r.y+=y;r.px.push((y*600+x)*4);
  }
  return {img:img,list:list,L:L,P:P};
}
function paint(d,upto){
  var data=d.img.data;
  for(var i=0;i<upto;i++){var r=d.list[i],h=(i*137.5)%360,s=.75,l=.8,c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs((h/60)%2-1)),m=l-c/2,
    rgb=[[c,x,0],[x,c,0],[0,c,x],[0,x,c],[x,0,c],[c,0,x]][Math.floor(h/60)];
    r.px.forEach(function(o){data[o]=(rgb[0]+m)*255;data[o+1]=(rgb[1]+m)*255;data[o+2]=(rgb[2]+m)*255;data[o+3]=255})}
  g.clearRect(0,0,600,600);g.putImageData(d.img,0,0);
  g.strokeStyle='#22252b';g.lineWidth=2;g.beginPath();g.arc(300,300,270,0,7);d.L.forEach(function(s){g.moveTo(s[0][0],s[0][1]);g.lineTo(s[1][0],s[1][1])});g.stroke();
  d.P.forEach(function(p){g.fillStyle='#c2441f';g.beginPath();g.arc(p[0],p[1],9,0,7);g.fill()});
  g.fillStyle='#22252b';g.textAlign='center';g.textBaseline='middle';
  for(var k=0;k<upto;k++){var q=d.list[k];g.font='bold '+(q.c<900?15:24)+'px sans-serif';g.fillText(k+1,q.x/q.c,q.y/q.c)}
  $('[data-count]').textContent=upto;
}
function show(){
  clearInterval(timer);var d=regions(),total=d.list.length,i=0,btn=$('[data-act="next"]');
  d.list.sort(function(a,b){return Math.atan2(a.y/a.c-300,a.x/a.c-300)-Math.atan2(b.y/b.c-300,b.x/b.c-300)});
  btn.disabled=true;
  timer=setInterval(function(){
    i++;paint(d,i);
    if(i>=total){clearInterval(timer);$('[data-t="'+n+'"]').textContent=total;btn.disabled=n>=6;
      $('[data-guess]').hidden=n!==5;
      if(n===5)$('[data-msg]').textContent='1, 2, 4, 8, 16. 규칙이 보이죠?';
      if(n===6){$('[data-verdict]').textContent=said(guess.get())+'정답은 '+total+'조각! 32가 아니에요.';$('[data-msg]').textContent='번호를 직접 세어 보세요. 정말 31개예요.'}}
  },n===6?90:60);
}
box.addEventListener('click',function(e){
  var a=e.target.closest('[data-act]');if(!a)return;used();
  if(a.dataset.act==='next'){n++;$('[data-guess]').hidden=true;show()}
  else{n=1;guess.clear();$('[data-verdict]').textContent='';for(var i=1;i<=6;i++)$('[data-t="'+i+'"]').textContent='';$('[data-msg]').textContent='점을 하나씩 늘려 보세요.';show()}
});
show();
})();
