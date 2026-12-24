{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
// Em fileiras, cada foto ocupa a largura proporcional ao seu formato
$$('.fila img').forEach(i=>{i.loading='eager';const f=()=>i.parentNode.style.flex=i.naturalWidth/i.naturalHeight;i.complete&&i.naturalWidth?f():i.addEventListener('load',f)});
const D=$('#luz'),R=$('.rolo');let n=0,k=0,volta;
const pinta=()=>{$('#conta').textContent=n>1?`${k+1} de ${n}`:'';$('#ant').hidden=$('#prox').hidden=n<2;$('#ant').setAttribute('aria-disabled',k===0);$('#prox').setAttribute('aria-disabled',k===n-1)};
const vai=(i,b)=>{if(i<0||i>=n)return;R.scrollTo({left:i*R.clientWidth,behavior:b||(matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth')});k=i;pinta()};
document.addEventListener('click',e=>{const b=e.target.closest('button.f');if(!b)return;
 const g=$$('button.f').filter(x=>x.dataset.g===b.dataset.g);volta=b;n=g.length;
 R.replaceChildren(...g.map(x=>{const f=document.createElement('figure'),o=x.querySelector('img'),i=new Image();i.alt=o.alt;i.src=x.dataset.original||o.src;f.append(i);return f}));
 D.showModal();vai(g.indexOf(b),'instant');$('#fechar').focus()});
R.addEventListener('scrollend',()=>{k=Math.round(R.scrollLeft/R.clientWidth);pinta()});
$('#ant').onclick=()=>vai(k-1);$('#prox').onclick=()=>vai(k+1);$('#fechar').onclick=()=>D.close();
D.addEventListener('close',()=>volta?.focus({preventScroll:true}));
D.addEventListener('keydown',e=>{const d={ArrowLeft:-1,ArrowRight:1}[e.key];if(d){e.preventDefault();vai(k+d)}});
addEventListener('resize',()=>D.open&&vai(k,'instant'));
}
