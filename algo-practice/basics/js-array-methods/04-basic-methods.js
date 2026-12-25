//push()
const games = ['Minecraft', 'Terraria'];
games.push('Portal 2')
console.log(games); // ['Minecraft', 'Terraria', 'Portal 2']

const nums = [ 10 , 20 ,30]
result = nums.push(100)
console.log(nums) // [10, 20, 30, 100]
console.log(result) // 4

//pop()
const tasks = ['Уроки', 'Уборка', 'Прогулка'];
lastTask = tasks.pop()
console.log(lastTask) // 'Прогулка'
console.log(tasks) // ['Уроки', 'Уборка']

//unshift()
const players = ['Борис', 'Виктор'];
const newPlayers = players.unshift('Глеб' , 'Даша')
console.log(newPlayers) // 4
console.log(players) // ['Глеб', 'Даша', 'Борис', 'Виктор']

//shift()
const orders = ['Заказ №1', 'Заказ №2', 'Заказ №3'];
firstOrder = orders.shift()
console.log(firstOrder) // 'Заказ №1'
console.log(orders) // ['Заказ №2', 'Заказ №3']

//includes()
const ingredients = ['мука', 'молоко', 'яйца'];
console.log(ingredients.includes('молоко')) // true
console.log(ingredients.includes('мука')) // true
if(ingredients.includes('яйца')){
    console.log('Доступ разрешен') // 'Доступ разрешен'
}

//indexOf()
const animals = [
    'кот',
    'собака',
    'попугай',
];

console.log(animals.indexOf('попугай')) // 2
console.log(animals.indexOf('тигр')) // -1
console.log(animals.indexOf('собака')) // 1
const position = animals.indexOf('тигр')
if(position === - 1){
    console.log('Животное отсутствует') // 'Животное отсутствует'
}

//at()
const scores = [12, 25, 38, 41, 56];
console.log(scores.at(0)) // 12
console.log(scores.at(-1)) // 56
console.log(scores.at(-2)) // 41
console.log(scores.at(10)) // undefined

//concat()
const first = [1, 2, 3];
const second = [4, 5];
const third = [6, 7];
allNumbers = first.concat(second , third);
console.log(allNumbers); // [1, 2, 3, 4, 5, 6, 7]
const bigFirst = first.concat(100)
console.log(bigFirst) // [1, 2, 3, 100]

//reverse()
const letters = ['a', 'b', 'c', 'd'];
const reversLetters = letters.reverse()
console.log(letters) // ['d', 'c', 'b', 'a']
console.log(reversLetters) // ['d', 'c', 'b', 'a']

//join()
const words = ['JavaScript', 'это', 'интересно'];
const numbers = [10, 20, 30, 40];
console.log(words) // ['JavaScript', 'это', 'интересно']
console.log(numbers) // [10, 20, 30, 40]
console.log(words.join(' ') + '!') // 'JavaScript это интересно!'
console.log(numbers.join(' - ') + ' = ?') // '10 - 20 - 30 - 40 = ?'