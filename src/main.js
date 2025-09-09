console.log('JS #1. Домашнє завдання. Основи JavaScript: Працюємо зі змінними, типами даних')

/*
 * Завдання #1
 *
 * Створіть змінні наступних типів даних зі вказаними значеннями:
 * - число (number)
 * - рядок (string)
 * - булеве значення (boolean)
 * - масив (array)
 * - об'єкт (object)
 */

const myNum = 10;
const myStr = 'some string';
const myBool = true;
const myArr = [1, 2, 3, 4, 5];
const myObj = { first: 'First Name', last: 'Last Name' };

/*
 * Завдання #2
 *
 * Відформатуйте ціле число, яке зберігається в змінній myNum, 
 * щоб отримати результат з 2 знаками після коми.
 * Результат збережіть у змінній decimal2.
 */

const decimal2 = myNum.toFixed(2); // результат буде рядком "10.00"
// якщо треба саме число:
const decimal2Num = parseFloat(myNum.toFixed(2));



/*
 * Завдання #3
 *
 * Створіть змінну myBigInt і запишіть в неї число 123n (тип BigInt).
 * Потім збільшіть його на 1 та запишіть результат в цю ж змінну.
 */

let myBigInt = 123n;
myBigInt += 1n;
