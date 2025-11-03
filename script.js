
let userBirthday = '2022-01-01';

function validateAge(user) {
  let now = new Date();
  let birthdayDate = new Date(user);
  let y1 = now.getFullYear(), m1 = now.getMonth(), day1 = now.getDate();
  let y2 = birthdayDate.getFullYear(), m2 = birthdayDate.getMonth(), day2 = birthdayDate.getDate();
  let years = y1 - y2;
  if (m2 < m1 || (m2 === m1 && day2 < day1)) {
    years--;
  }
  if (Math.abs(years) >= 14) {
    return true;
  }
  return false;
}

console.log(validateAge(userBirthday));