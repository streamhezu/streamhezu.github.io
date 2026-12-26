function compare(first,monthly,year,n){
  const cost=i=>first+monthly*(i-1)
  const money=x=>(x/100).toFixed(2)
  const diff=year-cost(n)
  let i=1
  while(i<=12 && cost(i)<year)i++
  return '按月共 '+money(cost(n))+' 元，年付 '+money(year)+' 元。'+(diff===0?'两者同价':(diff>0?'按月':'年付')+'省 '+money(Math.abs(diff))+' 元')+'。'+(i>12?'全年按月更便宜。':'用满 '+i+' 个月起，年付不高于按月总价。')
}
const form=document.querySelector('#budget')
function update(){
  const values=Array.from(form.querySelectorAll('input'),(el,i)=>Math.round(el.valueAsNumber*(i===3?1:100)))
  form.querySelector('output').textContent=form.checkValidity()?compare(...values):'请填写非负金额和 1 至 12 的整数月份。'
}
form.oninput=update
form.onreset=()=>setTimeout(update,0)
form.onsubmit=e=>e.preventDefault()
update()
