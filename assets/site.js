{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Nas fotos menores, a largura acompanha o formato de cada uma
$$('.mini img:not([width])').forEach(i=>{i.loading='eager';const f=()=>i.parentNode.style.setProperty('--r',i.naturalWidth/i.naturalHeight);i.complete&&i.naturalWidth?f():i.addEventListener('load',f)});
const D=$('#luz'),R=$('.rolo');let n=0,k=0,volta;
// zoom: 1 pixel da foto = 1 pixel da tela; arraste para ver o resto
const Z=$('#zoom'),fig=()=>R.children[k],real=i=>i.naturalWidth/devicePixelRatio;
let toque=null,moveu=false;
function botao(){const f=fig(),i=f&&f.querySelector('img'),p=f&&f.classList.contains('perto');if(!i)return;
 const da=p||(i.naturalWidth&&real(i)>i.clientWidth*1.15);Z.hidden=!da;Z.textContent=p?'Reduzir':'Ampliar';i.style.cursor=da?'':'default'}
function longe(){const f=R.querySelector('.perto');if(!f)return;f.classList.remove('perto','arrasta');f.removeAttribute('tabindex');f.querySelector('img').style.width='';R.classList.remove('fixo');botao()}
function perto(cx,cy){const f=fig(),i=f.querySelector('img');if(!i.naturalWidth||real(i)<=i.clientWidth*1.15)return;
 const r=i.getBoundingClientRect(),px=(cx-r.left)/r.width,py=(cy-r.top)/r.height;
 f.classList.add('perto');f.tabIndex=0;R.classList.add('fixo');i.style.width=real(i)+'px';
 f.scrollLeft=px*i.offsetWidth-f.clientWidth/2;f.scrollTop=py*i.offsetHeight-f.clientHeight/2;botao()}
// mostra a versao leve na hora e troca pela original so na foto que esta aberta
function original(){const i=fig()?.querySelector('img');if(!i?.dataset.o)return;const u=i.dataset.o;delete i.dataset.o;const g=new Image();
 g.onload=()=>{const f=i.closest('.perto'),w=i.offsetWidth;i.src=u;i.decode().catch(()=>{}).then(()=>{if(f&&i.closest('.perto')){const q=real(i)/w,x=(f.scrollLeft+f.clientWidth/2)*q,y=(f.scrollTop+f.clientHeight/2)*q;i.style.width=real(i)+'px';f.scrollLeft=x-f.clientWidth/2;f.scrollTop=y-f.clientHeight/2}botao()})};
 g.onerror=()=>{i.dataset.o=u};g.src=u}
Z.onclick=()=>fig().classList.contains('perto')?longe():perto(innerWidth/2,innerHeight/2);
R.addEventListener('pointerdown',e=>{moveu=false;const f=e.target.closest('.perto');if(f&&e.pointerType==='mouse'&&e.button===0)toque={f,x:e.clientX,y:e.clientY,l:f.scrollLeft,t:f.scrollTop}});
addEventListener('pointermove',e=>{if(!toque)return;const dx=e.clientX-toque.x,dy=e.clientY-toque.y;if(Math.hypot(dx,dy)>4){moveu=true;toque.f.classList.add('arrasta')}toque.f.scrollLeft=toque.l-dx;toque.f.scrollTop=toque.t-dy});
addEventListener('pointerup',()=>{toque?.f.classList.remove('arrasta');toque=null});
R.addEventListener('click',e=>{if(moveu||e.target.tagName!=='IMG')return;fig().classList.contains('perto')?longe():perto(e.clientX,e.clientY)});
const pinta=()=>{$('#conta').textContent=n>1?`${k+1} de ${n}`:'';$('#ant').hidden=$('#prox').hidden=n<2;$('#ant').setAttribute('aria-disabled',k===0);$('#prox').setAttribute('aria-disabled',k===n-1);botao();original()};
const vai=(i,b)=>{if(i<0||i>=n)return;longe();R.scrollTo({left:i*R.clientWidth,behavior:b||(matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth')});k=i;pinta()};
document.addEventListener('click',e=>{const b=e.target.closest('button.f');if(!b)return;
 const g=$$('button.f').filter(x=>x.dataset.g===b.dataset.g);volta=b;n=g.length;
 R.replaceChildren(...g.map(x=>{const f=document.createElement('figure'),o=x.querySelector('img'),i=new Image();i.alt=o.alt;i.className='da';i.draggable=false;i.addEventListener('load',botao);i.src=o.src;if(x.dataset.original)i.dataset.o=x.dataset.original;f.append(i);return f}));
 D.showModal();vai(g.indexOf(b),'instant');$('#fechar').focus()});
R.addEventListener('scrollend',()=>{k=Math.round(R.scrollLeft/R.clientWidth);pinta()});
$('#ant').onclick=()=>vai(k-1);$('#prox').onclick=()=>vai(k+1);$('#fechar').onclick=()=>D.close();
D.addEventListener('cancel',e=>{if(R.querySelector('.perto')){e.preventDefault();longe();Z.focus()}});
D.addEventListener('close',()=>{longe();volta?.focus({preventScroll:true})});
D.addEventListener('keydown',e=>{const f=R.querySelector('.perto'),s={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(f&&s){e.preventDefault();f.scrollBy(s[0]*120,s[1]*120);return}
 const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();vai(k+d)}});
addEventListener('resize',()=>D.open&&vai(k,'instant'));
}
