const NewYear = new Date('2026-01-01 00:00:00');

let timer = setInterval(() => {
  const now = new Date();
  let diff = NewYear - now;
  if (diff < 0) {
    clearInterval(timer);
    document.getElementById('timer').innerText = 'С Новым Годом!';
    return;
  }

  // Считаем месяцы
  let months = NewYear.getMonth() - now.getMonth() + (12 * (NewYear.getFullYear() - now.getFullYear()));
  // Создаём временную дату: текущее число + найденные месяцы
  let tempDate = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds());
  if (tempDate > NewYear) {
    months--;
    tempDate = new Date(now.getFullYear(), now.getMonth() + months, now.getDate(), now.getHours(), now.getMinutes(), now.getSeconds());
  }

  let diffMs = NewYear - tempDate;
  let totalSeconds = Math.floor(diffMs / 1000);

  let days = Math.floor(totalSeconds / (60 * 60 * 24));
  let hours = Math.floor((totalSeconds % (60 * 60 * 24)) / (60 * 60));
  let minutes = Math.floor((totalSeconds % (60 * 60)) / 60);
  let seconds = totalSeconds % 60;

  document.getElementById('timer').innerText =
    ` ${months} месяцев, ${days} дней, ${hours} часов, ${minutes} минут, ${seconds} секунд`;

}, 1000);