const form = document.querySelector('#budget');
const output = form.querySelector('output');
function calculate() {
  if (!form.checkValidity()) {
    output.textContent = '请输入月费、正数汇率和 1 至 12 的整数月数。';
    return;
  }
  const [cost,rate,months] = Array.from(form.querySelectorAll('input'), el => el.valueAsNumber);
  const yuan = cost * rate;
  output.textContent = Number.isFinite(yuan * months)
    ? `每月约 ¥${yuan.toFixed(2)}，${months} 个月合计约 ¥${(yuan * months).toFixed(2)} 人民币。`
    : '请检查输入的金额和汇率。';
}
form.addEventListener('input', calculate);
form.addEventListener('submit', event => { event.preventDefault(); calculate(); });
