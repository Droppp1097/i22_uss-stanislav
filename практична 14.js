// Завдання 1. Простий лічильник
{
  for (let i = 1; i <= 10; i++) {
    console.log(i);
  }
}

// Завдання 2. Зворотний відлік
{
  let i = 10;
  while (i >= 1) {
    console.log(i);
    i--;
  }
  console.log('Старт!');
}

// Завдання 3. Парні числа
{
  for (let i = 2; i <= 20; i += 2) {
    console.log(i);
  }
}

// Завдання 4. Сума чисел
{
  let sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += i;
  }
  console.log(`Сума: ${sum}`);
}

// Завдання 5. Таблиця множення
{
  for (let i = 1; i <= 10; i++) {
    console.log(`5 × ${i} = ${5 * i}`);
  }
}

// Завдання 6. Перебір символів рядка
{
  let word = "JavaScript";
  for (const char of word) {
    console.log(char);
  }
}

// Завдання 7. Завершення циклу — break
{
  for (let i = 1; i <= 20; i++) {
    if (i === 6) {
      break;
    }
    console.log(i);
  }
}