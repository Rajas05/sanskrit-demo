(function(){
var $=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var mb=document.querySelector('.menu-btn'),nav=document.getElementById('nav');
if(mb)mb.onclick=function(){var o=nav.classList.toggle('open');mb.setAttribute('aria-expanded',o);mb.textContent=o?'Close':'Menu'};
/* picture carousel: moves slowly, stops for good once someone takes over */
$('.ssb-slides').forEach(function(s){var f=$('figure',s);if(f.length<2)return;var i=0,t=null,still=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches,play=!still,hold=false;
s.classList.add('ready');s.setAttribute('role','group');s.setAttribute('aria-roledescription','carousel');s.setAttribute('aria-label','Pictures with a Sanskrit phrase');
function svg(d){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true"><path d="'+d+'"/></svg>'}
var c=document.createElement('div');c.className='ssb-ctl';c.innerHTML='<button type="button" aria-label="Previous picture">'+svg('M15 4 7 12l8 8')+'</button><button type="button"></button><button type="button" aria-label="Next picture">'+svg('m9 4 8 8-8 8')+'</button>';s.appendChild(c);var b=$('button',c);
function show(n){i=(n+f.length)%f.length;f.forEach(function(x,k){x.classList.toggle('on',k===i)})}
function run(){clearInterval(t);if(play)t=setInterval(function(){if(!hold&&!document.hidden)show(i+1)},6000);b[1].setAttribute('aria-label',play?'Pause pictures':'Play pictures');b[1].innerHTML=svg(play?'M8 5v14M16 5v14':'M8 5v14l10-7z')}
b[0].onclick=function(){play=false;run();show(i-1)};b[2].onclick=function(){play=false;run();show(i+1)};b[1].onclick=function(){play=!play;run()};
s.onmouseenter=function(){hold=true};s.onmouseleave=function(){hold=false};
var x0=null;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});s.addEventListener('touchend',function(e){if(x0===null)return;var d=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(d)>45){play=false;run();show(i+(d<0?1:-1))}});
show(0);run()});
/* a sent form shows progress and cannot be sent twice */
$('.ssb-form').forEach(function(f){f.addEventListener('submit',function(e){if(e.defaultPrevented)return;var b=f.querySelector('.ssb-btn');if(!b)return;if(b.getAttribute('aria-busy')==='true'){e.preventDefault();return}b.style.minWidth=b.offsetWidth+'px';b.dataset.t=b.textContent;b.setAttribute('aria-busy','true');b.textContent=f.querySelector('input[type=file]')?'Uploading…':'Sending…'})});
window.addEventListener('pageshow',function(){$('.ssb-btn[aria-busy=true]').forEach(function(b){b.removeAttribute('aria-busy');b.textContent=b.dataset.t})});
/* Razorpay */
$('[data-razorpay]').forEach(function(b){b.onclick=function(){var f=document.getElementById('ssb-paid'),say=document.querySelector('.ssb-pay-say');if(!window.Razorpay){say.textContent='The payment window could not load. Check your connection and reload this page.';return}
var o=JSON.parse(b.dataset.razorpay);o.handler=function(r){b.disabled=true;b.textContent='Confirming…';f.elements.razorpay_payment_id.value=r.razorpay_payment_id;f.elements.razorpay_signature.value=r.razorpay_signature;f.submit()};o.modal={ondismiss:function(){say.textContent='Payment not finished. Your form is saved, so you can pay whenever you are ready.'}};new Razorpay(o).open()}});
/* letters */
var voice=null;function find(){var v=window.speechSynthesis?speechSynthesis.getVoices():[];voice=v.filter(function(x){return/^(sa|hi|mr)/i.test(x.lang)})[0]||null;$('.ssb-hear').forEach(function(b){b.hidden=!voice})}
if(window.speechSynthesis){find();speechSynthesis.onvoiceschanged=find}
$('.ssb-letters').forEach(function(box){var w=$('.ssb-word',box)[0],b=$('.ssb-hang button',box);
b.forEach(function(x){x.onclick=function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});w.querySelector('b').textContent=x.dataset.w;w.querySelector('i').textContent=x.dataset.t;w.querySelector('span').textContent=x.dataset.m}});
$('.ssb-hear',box)[0].onclick=function(){var u=new SpeechSynthesisUtterance(w.querySelector('b').textContent);u.voice=voice;u.lang=voice.lang;u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}});
/* verse */
$('.ssb-verse').forEach(function(v){var b=$('button',v);b.forEach(function(x){x.onclick=function(){b.forEach(function(y){y.setAttribute('aria-pressed',y===x)});v.querySelector('.ssb-gloss').textContent=x.textContent+' means '+x.dataset.m}})});
/* course finder */
$('.ssb-find').forEach(function(f){var st={};$('.ssb-pick button',f).forEach(function(b){b.onclick=function(){$('button',b.parentNode).forEach(function(y){y.setAttribute('aria-pressed',y===b)});st[b.dataset.key]=b.dataset.val;var n=0;$('.ssb-reg li',f).forEach(function(li){var ok=Object.keys(st).every(function(k){return!st[k]||li.dataset[k]===st[k]});li.hidden=!ok;n+=ok});f.querySelector('.ssb-empty').hidden=n>0}})});
/* arriving from "Who is learning?" */
var want=decodeURIComponent(location.hash.slice(1)).replace('age-','').replace('plus','+').replace('to','–');if(want)$('.ssb-pick button[data-key=age]').forEach(function(b){if(b.dataset.val===want)b.click()});
/* match */
function mix(a){a=a.slice();for(var i=a.length;i>1;){var j=Math.floor(Math.random()*i--),t=a[i];a[i]=a[j];a[j]=t}return a}
$('.ssb-match').forEach(function(g){var all=JSON.parse(g.dataset.words),bd=g.querySelector('.ssb-match-board'),say=g.querySelector('.ssb-match-say'),pick=null,left=0;
function deal(){var w=mix(all).slice(0,5);left=5;pick=null;bd.innerHTML='';mix(w).forEach(function(x){add(x[0],x,1)});mix(w).forEach(function(x){add(x[1],x,0)});say.textContent='Tap a Sanskrit word, then its meaning.'}
function add(t,x,s){var b=document.createElement('button');b.type='button';b.textContent=t;b.setAttribute('aria-pressed','false');if(s)b.lang='sa';b._w=x;b._s=s;b.onclick=function(){tap(b)};bd.appendChild(b)}
function tap(b){if(b.classList.contains('ok'))return;if(!pick||pick._s===b._s){if(pick)pick.setAttribute('aria-pressed','false');pick=b;b.setAttribute('aria-pressed','true');return}
var p=pick;pick=null;p.setAttribute('aria-pressed','false');
if(p._w===b._w){[p,b].forEach(function(x){x.classList.add('ok');x.setAttribute('aria-disabled','true')});left--;say.textContent=left?b._w[0]+' is '+b._w[1]+'. '+left+' to go.':'All five. साधु! Well done.'}
else{b.classList.add('no');say.textContent='Not that one. Try again.';setTimeout(function(){b.classList.remove('no')},600)}}
g.querySelector('[data-new]').onclick=deal;deal()});
})();
