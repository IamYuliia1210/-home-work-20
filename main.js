/* #1 userObj */

const userObj = {
  firstName: 'John',
  lastName: 'Smith',
  age: 30
};
// console.log(userObj);

/* #2 fullName() */

const userObj = {
  firstName: 'John',
  lastName: 'Smith',
  age: 30,
  fullName() {
    return `${this.firstName} ${this.lastName}`;
  }
};
// console.log(userObj.fullName()); // John Smith

/* #3 defUpperStr('My text') */


function defUpperStr(str) {
  return (str || 'Default Text').toUpperCase();
}
// console.log(defUpperStr('My text')); // MY TEXT
// console.log(defUpperStr()); // DEFAULT TEXT

/* #4 evenFn(n) */

function evenFn(n) {
  const arr = [];
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) arr.push(i);
  }
  return arr;
}
// console.log(evenFn(10)); // [2, 4, 6, 8, 10]

/* #5 weekFn(n) з switch / case */

function weekFn(n) {
  if (typeof n !== 'number' || !Number.isInteger(n) || n < 1 || n > 7) return null;

  let dayName;
  switch (n) {
    case 1: dayName = 'Понеділок'; break;
    case 2: dayName = 'Вівторок'; break;
    case 3: dayName = 'Середа'; break;
    case 4: dayName = 'Четвер'; break;
    case 5: dayName = 'П’ятниця'; break;
    case 6: dayName = 'Субота'; break;
    case 7: dayName = 'Неділя'; break;
    default: dayName = null;
  }
  return dayName;
}
// console.log(weekFn(3)); // Середа
// console.log(weekFn('2')); // null

/* #6 ageClassification(n) */

function ageClassification(n) {
  return n < 0 ? null :
         n <= 24 ? 'Дитинство' :
         n <= 44 ? 'Молодість' :
         n <= 65 ? 'Зрілість' :
         n <= 75 ? 'Старість' :
         n <= 90 ? 'Довголіття' :
         n <= 122 ? 'Рекорд' :
         null;
}
// console.log(ageClassification(44.01)); // Зрілість

/* #7 oddFn(n) */

function oddFn(n) {
  const arr = [];
  let i = 1;
  while (i <= n) {
    if (i % 2 !== 0) arr.push(i);
    i++;
  }
  return arr;
}
// console.log(oddFn(10)); // [1, 3, 5, 7, 9]

/* #8 mainFunc(a, b, callback)*/

function mainFunc(a, b, cb) {
  return typeof cb === 'function' ? cb(a, b) : false;
}

function cbRandom(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function cbPow(a, b) {
  return Math.pow(a, b);
}

function cbAdd(a, b) {
  return a + b;
}
// console.log(mainFunc(2, 5, cbRandom)); // рандомне число 2..5
// console.log(mainFunc(2, 5, cbPow));    // 32
// console.log(mainFunc(2, 5, cbAdd));    // 7
// console.log(mainFunc(2, 5, 'not a func')); // false