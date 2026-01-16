const name = prompt("Введите ваше имя:");
const age = parseInt(prompt("Введите ваш возраст:"));

if (age < 18) {
    console.log("Привет, ${name}! Ты школьник");
} else if (age <= 65) {
    console.log("Привет, ${name}! Ты взрослый человек");
} else {
    console.log("Привет, ${name}! Для возрастных лиц у нас скидки");
}