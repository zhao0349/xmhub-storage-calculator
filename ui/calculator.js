const form = document.querySelector('form');
const duration = document.querySelector('#duration');
const daily = document.querySelector('#daily');
const required = document.querySelector('#required');
const bytesPerUnit = { GB: 1e9, TB: 1e12, GiB: 2 ** 30, TiB: 2 ** 40 };
const format = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 });
function update() {
  const values = new FormData(form);
  const bytes = Number(values.get('capacity')) * bytesPerUnit[values.get('unit')];
  const dailyBytes = Number(values.get('bitrate')) * 1e6 / 8 * Number(values.get('channels')) * 86400;
  const days = bytes / dailyBytes;
  if (!form.checkValidity() || !Number.isFinite(days)) {
    duration.textContent = '—';
    daily.textContent = '请填写有效容量、码率、整数通道数和目标天数。';
    required.textContent = '';
    return;
  }
  duration.textContent = days >= 1 ? format.format(days) + ' 天' : format.format(days * 24) + ' 小时';
  daily.textContent = '每天写入约 ' + format.format(dailyBytes / 1e9) + ' GB';
  const target = Number(values.get('retention'));
  const unit = values.get('unit');
  required.textContent = '保留 ' + target + ' 天约需 ' + format.format(dailyBytes * target / bytesPerUnit[unit]) + ' ' + unit;
}
form.addEventListener('input', update);
update();
