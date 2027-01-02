(function(){
var box=document.getElementById('tool-paper-fold'),seen=false;
if(!box)return;
var $=function(s){return box.querySelector(s)},n=0,timer;
function used(){if(!seen){seen=true;if(window.gtag)window.gtag('event','tool_use',{tool:'paper_fold'})}}
function options(el,list,onPick){
  el.innerHTML=list.map(function(t,i){return '<button type="button" data-o="'+i+'" aria-pressed="false">'+t+'</button>'}).join('');
  var picked=null;
  el.onclick=function(e){var b=e.target.closest('[data-o]');if(!b)return;picked=list[+b.dataset.o];el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});if(onPick)onPick(picked)};
  return {get:function(){return picked},clear:function(){picked=null;el.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',false)})}};
}
function said(g){return g?'당신의 답은 '+g+'. ':''}
function said(g){return g?'고른 답은 '+g+'. ':''}
var guess=options($('[data-opts]'),['27번','270번','2,700번']);
var MARK=[[0,'종이 한 장'],[10,'손가락 길이쯤 (10cm)'],[14,'어른 키만큼'],[23,'555m 롯데월드타워를 넘었어요'],[27,'에베레스트보다 높아요'],[30,'우주에 나왔어요 (100km 위)'],[42,'달에 닿았어요!']];
function len(k){var mm=.1*Math.pow(2,k);if(mm<10)return mm.toFixed(1)+'mm';if(mm<1000)return (mm/10).toFixed(1)+'cm';if(mm<1e6)return Math.round(mm/1000).toLocaleString()+'m';return Math.round(mm/1e6).toLocaleString()+'km'}
function draw(){
  $('[data-n]').textContent=n;$('[data-h]').textContent=len(n);
  $('[data-mark]').textContent=MARK.filter(function(m){return n>=m[0]}).pop()[1];
  if(n===42)$('[data-verdict]').textContent='42번 만에 달을 지났어요. 바로 앞 41번에서는 약 22만 km로, 절반을 조금 넘었을 뿐이에요.';
  else if(n>=27)$('[data-verdict]').textContent=said(guess.get())+'에베레스트(8,849m)는 27번이면 넘어요.';
  else $('[data-verdict]').textContent='';
  box.querySelectorAll('[data-act="one"],[data-act="all"]').forEach(function(b){b.disabled=n>=42});
}
box.addEventListener('click',function(e){
  var a=e.target.closest('[data-act]');if(!a)return;used();clearInterval(timer);
  if(a.dataset.act==='one'){n++;draw()}
  else if(a.dataset.act==='all'){timer=setInterval(function(){n++;draw();if(n>=42)clearInterval(timer)},170)}
  else{n=0;guess.clear();draw()}
});
draw();
})();
