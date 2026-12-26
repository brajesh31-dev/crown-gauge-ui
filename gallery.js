const input=document.querySelector('#search'),category=document.querySelector('#category'),entries=[...document.querySelectorAll('.entry')],count=document.querySelector('#results'),empty=document.querySelector('#empty');
const total=document.querySelector('#collection-total');if(total)total.textContent=String(entries.length).padStart(2,'0');
const update=()=>{
  const query=input.value.trim().toLowerCase(),words=query.split(/\s+/).filter(Boolean),group=category.value;
  let shown=0;for(const item of entries){const match=(group==='all'||item.dataset.category===group)&&words.every(word=>item.dataset.search.includes(word));item.hidden=!match;shown+=Number(match)}
  count.textContent=shown+' of '+entries.length+' components';empty.hidden=shown!==0;
};
input.addEventListener('input',update);category.addEventListener('change',update);
document.querySelector('#reset').addEventListener('click',()=>{input.value='';category.value='all';update();input.focus()});
