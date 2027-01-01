document.addEventListener('DOMContentLoaded',function(){
 var q=document.getElementById('recipe-search'),cat=document.getElementById('recipe-cat');
 if(!q)return;
 function filter(){var term=q.value.toLowerCase(),c=cat?cat.value:'';
  document.querySelectorAll('[data-recipe]').forEach(function(el){
   var ok=el.textContent.toLowerCase().includes(term)&&(!c||el.dataset.cat===c);
   el.style.display=ok?'':'none';});}
 q.addEventListener('input',filter); if(cat)cat.addEventListener('change',filter);
});
