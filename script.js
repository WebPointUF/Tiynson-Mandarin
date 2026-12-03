(function(){
'use strict';
var DISHES=[
 {n:'Dagens lunch',d:'Inkl. sallad, dryck och kaffe',p:99,c:'lunch'},
 {n:'Lunchbuffé',d:'Flera varmrätter, sallad, dryck och kaffe',p:109,c:'lunch'},
 {n:'Wok med ris',d:'Wokade grönsaker och kött i het wok, serveras med ris',p:129,c:'wok'},
 {n:'Wok med nudlar',d:'Äggnudlar, grönsaker och vald proteinsort',p:135,c:'wok'},
 {n:'Biff med lök och svamp',d:'Mör biff, lök och svamp i smakrik sås',p:159,c:'biff'},
 {n:'Kyckling i söt-sur sås',d:'Krispig kyckling med ananas och paprika',p:139,c:'biff'},
 {n:'Biff med bambuskott',d:'Wokad biff, bambuskott och vitlök',p:165,c:'biff'},
 {n:'Tofu med grönsaker',d:'Wokad tofu och säsongens grönsaker',p:119,c:'veg'},
 {n:'Vegetariska dumplings',d:'Ångkokta, serveras med dippsås',p:99,c:'veg'}
];
var list=document.getElementById('dishes');
function render(f){
 list.innerHTML='';
 DISHES.filter(function(x){return f==='all'||x.c===f}).forEach(function(x){
  var li=document.createElement('li');
  var box=document.createElement('div');
  var h=document.createElement('h3');h.textContent=x.n;
  var p=document.createElement('p');p.textContent=x.d;
  var pr=document.createElement('span');pr.className='price';pr.textContent=x.p+' kr';
  box.append(h,p);li.append(box,pr);list.appendChild(li);
 });
}
render('all');
document.querySelectorAll('.chip').forEach(function(b){
 b.addEventListener('click',function(){
  document.querySelectorAll('.chip').forEach(function(c){c.classList.remove('active');c.setAttribute('aria-pressed','false')});
  b.classList.add('active');b.setAttribute('aria-pressed','true');render(b.dataset.filter);
 });
});

// mobile nav
var nav=document.getElementById('menu'),tg=document.querySelector('.nav-toggle');
tg.addEventListener('click',function(){var o=nav.classList.toggle('open');tg.setAttribute('aria-expanded',o)});
nav.addEventListener('click',function(e){if(e.target.closest('a'))nav.classList.remove('open'),tg.setAttribute('aria-expanded',false)});
document.getElementById('year').textContent=new Date().getFullYear();

// booking modal
var m=document.getElementById('booking'),form=document.getElementById('bk-form'),ok=document.getElementById('bk-ok'),err=document.getElementById('bk-err'),last=null;
function open(){
 last=document.activeElement;form.hidden=false;ok.hidden=true;err.textContent='';
 var d=form.elements.date;var t=new Date();d.min=t.toISOString().slice(0,10);
 m.hidden=false;document.body.style.overflow='hidden';d.focus();
}
function close(){m.hidden=true;document.body.style.overflow='';if(last)last.focus()}
document.querySelectorAll('[data-open-booking]').forEach(function(b){b.addEventListener('click',function(){nav.classList.remove('open');open()})});
m.querySelector('.modal-close').addEventListener('click',close);
m.addEventListener('click',function(e){if(e.target===m)close()});
document.addEventListener('keydown',function(e){
 if(m.hidden)return;
 if(e.key==='Escape')close();
 if(e.key==='Tab'){ // focus trap
  var f=m.querySelectorAll('button,input,a[href]');f=Array.prototype.filter.call(f,function(x){return x.offsetParent});
  var a=f[0],z=f[f.length-1];
  if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}
  else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}
 }
});
form.addEventListener('submit',function(e){
 e.preventDefault();
 var bad=[];
 Array.prototype.forEach.call(form.elements,function(el){
  if(el.tagName!=='INPUT')return;
  var v=!el.value.trim()||!el.checkValidity();
  el.setAttribute('aria-invalid',v);if(v)bad.push(el);
 });
 if(bad.length){err.textContent='Kontrollera de markerade fälten.';bad[0].focus();return}
 var f=form.elements;
 var body='Bordsbokning: '+f.date.value+' kl '+f.time.value+', '+f.guests.value+' gäster. Namn: '+f.name.value+', tel: '+f.phone.value;
 form.hidden=true;ok.hidden=false;
 window.location.href='sms:014217700?&body='+encodeURIComponent(body);
});
})();
