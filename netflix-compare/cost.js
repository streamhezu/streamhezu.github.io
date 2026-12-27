const offers = [
  ['环球巴士基础档', 2999, 8888, 34888],
  ['环球巴士含升级保障', 3887, 11376, 45776],
  ['银河录像局', null, 9900, 36000]
];

// Prices are in fen. A combination may cover more months than requested.
function cheapest(months, [name, monthly, quarterly, annual]) {
  let best = {cost: annual, plan: '年付 1 次'};
  for (let q = 0; q <= Math.ceil(months / 3); q++) {
    const m = Math.max(0, months - 3 * q);
    if (m && monthly === null) continue;
    const cost = q * quarterly + m * (monthly ?? 0);
    if (cost < best.cost) {
      const plan = [q && `季付 ${q} 次`, m && `月付 ${m} 次`].filter(Boolean).join(' + ');
      best = {cost, plan};
    }
  }
  return `${name}：${(best.cost / 100).toFixed(2)} 元（${best.plan}）`;
}

const form = document.querySelector('#budget');
const input = form.querySelector('input');
const output = form.querySelector('output');
output.style.whiteSpace = 'pre-line';
function update() {
  output.textContent = input.checkValidity()
    ? offers.map(row => cheapest(input.valueAsNumber, row)).join('\n')
    : '请输入 1 到 12 之间的整数月数。';
}
form.addEventListener('input', update);
form.addEventListener('submit', event => {event.preventDefault(); update();});
update();
