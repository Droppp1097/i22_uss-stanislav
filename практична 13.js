// ===== Завдання 1 =====
{
  const input = prompt('Введіть ціле число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const num = Number(input);

    if (Number.isNaN(num) || !Number.isInteger(num)) {
      console.log('Потрібно ввести ціле число');
    } else if (num % 2 === 0) {
      console.log(`Число ${num} парне`);
    } else {
      console.log(`Число ${num} непарне`);
    }
  }
}

// ===== Завдання 2 =====
{
  const input = prompt('Введіть число:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const num = Number(input);

    if (Number.isNaN(num)) {
      console.log('Потрібно ввести число');
    } else if (num > 0) {
      console.log(`Число ${num} додатне`);
    } else if (num < 0) {
      console.log(`Число ${num} від'ємне`);
    } else {
      console.log('Це нуль');
    }
  }
}

// ===== Завдання 3 =====
{
  const input1 = prompt('Введіть перше число:');
  const input2 = prompt('Введіть друге число:');

  if (input1 === null || input2 === null) {
    console.log('Введення скасовано');
  } else if (input1.trim() === '' || input2.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const a = Number(input1);
    const b = Number(input2);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      console.log('Потрібно ввести числа');
    } else if (a > b) {
      console.log(`Більше число: ${a}`);
    } else if (b > a) {
      console.log(`Більше число: ${b}`);
    } else {
      console.log('Числа рівні');
    }
  }
}

// ===== Завдання 4 =====
{
  const input = prompt('Введіть оцінку (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const grade = Number(input);

    if (Number.isNaN(grade) || !Number.isInteger(grade) || grade < 1 || grade > 12) {
      console.log('Оцінка має бути цілим числом від 1 до 12');
    } else if (grade <= 3) {
      console.log('Початковий рівень');
    } else if (grade <= 6) {
      console.log('Середній рівень');
    } else if (grade <= 9) {
      console.log('Достатній рівень');
    } else {
      console.log('Високий рівень');
    }
  }
}

// ===== Завдання 5 =====
{
  const input = prompt('Введіть номер місяця (1–12):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const month = Number(input);

    if (Number.isNaN(month) || !Number.isInteger(month) || month < 1 || month > 12) {
      console.log('Такого місяця немає');
    } else if (month === 12 || month === 1 || month === 2) {
      console.log('Зима');
    } else if (month >= 3 && month <= 5) {
      console.log('Весна');
    } else if (month >= 6 && month <= 8) {
      console.log('Літо');
    } else {
      console.log('Осінь');
    }
  }
}

// ===== Завдання 6 =====
{
  const input = prompt('Введіть температуру повітря (°C):');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const t = Number(input);

    if (Number.isNaN(t)) {
      console.log('Потрібно ввести число');
    } else if (t < -10) {
      console.log('Дуже холодно, краще залишитися вдома');
    } else if (t <= 0) {
      console.log('Зимова куртка, шапка й рукавиці');
    } else if (t <= 10) {
      console.log('Демісезонна куртка');
    } else if (t <= 20) {
      console.log('Светр або вітровка');
    } else {
      console.log('Футболка');
    }
  }
}

// ===== Завдання 7 =====
{
  const input = prompt('Введіть рік:');

  if (input === null) {
    console.log('Введення скасовано');
  } else if (input.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const year = Number(input);

    if (Number.isNaN(year) || !Number.isInteger(year) || year <= 0) {
      console.log('Потрібно ввести коректний рік');
    } else {
      const isLeap = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
      console.log(isLeap ? `${year} — високосний рік` : `${year} — звичайний рік`);
    }
  }
}

// ===== Завдання 8 =====
{
  const ageInput = prompt('Введіть ваш вік:');

  if (ageInput === null) {
    console.log('Введення скасовано');
  } else if (ageInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const age = Number(ageInput);

    if (Number.isNaN(age) || age < 0 || !Number.isInteger(age)) {
      console.log('Некоректний вік');
    } else {
      const isWeekend = confirm('Сьогодні вихідний?');
      const isStudent = confirm('Ви студент?');
      const basePrice = isWeekend ? 200 : 150;

      if (age < 6) {
        console.log('Ціна квитка: 0 грн');
      } else {
        let discount = 0;

        if ((age >= 6 && age <= 17) || age >= 60) {
          discount = 0.3;
        } else if (isStudent) {
          discount = 0.2;
        }

        const finalPrice = basePrice * (1 - discount);
        console.log(`Ціна квитка: ${finalPrice} грн`);
      }
    }
  }
}

// ===== Завдання 9 =====
{
  const VALID_LOGIN = 'student';
  const VALID_PASS = 'js2026';

  const loginInput = prompt('Введіть логін:');

  if (loginInput === null) {
    console.log('Вхід скасовано');
  } else if (loginInput.trim() === '') {
    console.log('Логін не може бути порожнім');
  } else if (loginInput.trim().toLowerCase() !== VALID_LOGIN) {
    console.log('Користувача не знайдено');
  } else {
    const passInput = prompt('Введіть пароль:');

    if (passInput === null) {
      console.log('Вхід скасовано');
    } else if (passInput === VALID_PASS) {
      console.log(`Вітаємо, ${VALID_LOGIN}!`);
    } else {
      console.log('Неправильний пароль');
    }
  }
}

// ===== Завдання 10 =====
{
  const inA = prompt('Введіть сторону a:');
  const inB = prompt('Введіть сторону b:');
  const inC = prompt('Введіть сторону c:');

  if (inA === null || inB === null || inC === null) {
    console.log('Введення скасовано');
  } else if (inA.trim() === '' || inB.trim() === '' || inC.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const a = Number(inA);
    const b = Number(inB);
    const c = Number(inC);

    if (Number.isNaN(a) || Number.isNaN(b) || Number.isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
      console.log('Сторони мають бути додатними числами');
    } else if (a + b <= c || a + c <= b || b + c <= a) {
      console.log('Трикутник з такими сторонами не існує');
    } else {
      let type = '';

      if (a === b && b === c) {
        type = 'Рівносторонній трикутник';
      } else if (a === b || b === c || a === c) {
        type = 'Рівнобедрений трикутник';
      } else {
        type = 'Різносторонній трикутник';
      }

      const isRight =
        Math.abs(a * a + b * b - c * c) < 1e-9 ||
        Math.abs(a * a + c * c - b * b) < 1e-9 ||
        Math.abs(b * b + c * c - a * a) < 1e-9;

      if (isRight) {
        console.log(`${type}, прямокутний`);
      } else {
        console.log(type);
      }
    }
  }
}

// ===== Завдання 11 =====
{
  const countInput = prompt('Введіть кількість товарів:');
  const sumInput = prompt('Введіть суму замовлення:');

  if (countInput === null || sumInput === null) {
    console.log('Введення скасовано');
  } else if (countInput.trim() === '' || sumInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const count = Number(countInput);
    const sum = Number(sumInput);

    if (Number.isNaN(count) || !Number.isInteger(count) || count <= 0 || Number.isNaN(sum) || sum <= 0) {
      console.log('Некоректні дані');
    } else {
      const lastDigit = count % 10;
      const lastTwoDigits = count % 100;
      let word = 'товарів';

      if (lastDigit === 1 && lastTwoDigits !== 11) {
        word = 'товар';
      } else if (lastDigit >= 2 && lastDigit <= 4 && (lastTwoDigits < 12 || lastTwoDigits > 14)) {
        word = 'товари';
      }

      console.log(`У кошику ${count} ${word}. Доставка: ${sum >= 1000 ? 'безкоштовна' : '80 грн'}`);
    }
  }
}

// ===== Завдання 12 =====
{
  // а) Помилка: подвійне порівняння 18 <= age <= 60 працює неправильно (true/false порівнюється з 60).
  const age = 75;
  if (age >= 18 && age <= 60) {
    console.log('Робочий вік');
  }

  // б) Помилка: використано оператор присвоєння = замість суворого порівняння ===.
  let role = 'user';
  if (role === 'admin') {
    console.log('Панель адміністратора');
  }

  // в) Помилка: 0 є falsy-значенням, тому перевірка if (count) для 0 дає false.
  const count = 0;
  if (count >= 0) {
    console.log(`На складі: ${count}`);
  } else {
    console.log('Кількість не вказано');
  }

  // г) Помилка: відсутні фігурні дужки, тому другий console.log виконується завжди.
  const isAdmin = false;
  if (isAdmin) {
    console.log('Доступ дозволено');
    console.log('Усі записи видалено');
  }

  // ґ) Помилка: неправильний порядок гілок, умова >= 60 перехоплює всі оцінки від 60 і вище.
  const score = 95;
  if (score >= 90) {
    console.log('Відмінно');
  } else if (score >= 75) {
    console.log('Добре');
  } else if (score >= 60) {
    console.log('Задовільно');
  }

  // д) Помилка: answer приведено до числа через Number(), але порівнюється з рядком '5' через ===.
  const answer = Number(prompt('Скільки буде 2 + 3?'));
  if (answer === 5) {
    console.log('Правильно!');
  }
}

// ===== Завдання 13 =====
{
  const age = 16;
  const hasTicket = true;
  console.log(!(age >= 18 && hasTicket), age < 18 || !hasTicket);

  const isWeekend = false;
  const isHoliday = false;
  console.log(!(isWeekend || isHoliday), !isWeekend && !isHoliday);

  const x = 12;
  console.log(!(x > 0 && x < 10), x <= 0 || x >= 10);

  const user = { age: 20, balance: 500, isBlocked: false };
  const price = 300;

  const isAdult = user.age >= 18;
  const canAfford = user.balance >= price;
  const isActive = !user.isBlocked;

  if (isAdult && canAfford && isActive) {
    console.log('Можна купити');
  }
}

// ===== Завдання 14 =====
{
  const weightInput = prompt('Введіть вагу (кг):');
  const heightInput = prompt('Введіть зріст (см):');

  if (weightInput === null || heightInput === null) {
    console.log('Введення скасовано');
  } else if (weightInput.trim() === '' || heightInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const weight = Number(weightInput);
    const heightCm = Number(heightInput);

    if (Number.isNaN(weight) || weight < 20 || weight > 300) {
      console.log('Вага має бути від 20 до 300 кг');
    } else if (Number.isNaN(heightCm) || heightCm < 50 || heightCm > 250) {
      console.log('Зріст має бути від 50 до 250 см');
    } else {
      const heightM = heightCm / 100;
      const bmi = weight / (heightM * heightM);
      const roundedBmi = bmi.toFixed(1);

      if (bmi < 18.5) {
        console.log(`ІМТ ${roundedBmi} — недостатня вага`);
      } else if (bmi < 25) {
        console.log(`ІМТ ${roundedBmi} — норма`);
      } else if (bmi < 30) {
        console.log(`ІМТ ${roundedBmi} — надлишкова вага`);
      } else {
        console.log(`ІМТ ${roundedBmi} — ожиріння`);
      }
    }
  }
}

// ===== Завдання 15 =====
{
  const xInput = prompt('Введіть координату x:');
  const yInput = prompt('Введіть координату y:');

  if (xInput === null || yInput === null) {
    console.log('Введення скасовано');
  } else if (xInput.trim() === '' || yInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const x = Number(xInput);
    const y = Number(yInput);

    if (Number.isNaN(x) || Number.isNaN(y)) {
      console.log('Потрібно ввести числа');
    } else if (x === 0 && y === 0) {
      console.log('Початок координат');
    } else if (x === 0) {
      console.log('Точка лежить на осі Y');
    } else if (y === 0) {
      console.log('Точка лежить на осі X');
    } else if (x > 0 && y > 0) {
      console.log('I чверть');
    } else if (x < 0 && y > 0) {
      console.log('II чверть');
    } else if (x < 0 && y < 0) {
      console.log('III чверть');
    } else {
      console.log('IV чверть');
    }
  }
}

// ===== Завдання 16 =====
{
  const weightInput = prompt('Введіть вагу посилки (0–30 кг):');
  const zoneInput = prompt('Введіть зону доставки (1 — місто, 2 — область, 3 — Україна):');
  const sumInput = prompt('Введіть суму замовлення (грн):');

  if (weightInput === null || zoneInput === null || sumInput === null) {
    console.log('Введення скасовано');
  } else if (weightInput.trim() === '' || zoneInput.trim() === '' || sumInput.trim() === '') {
    console.log('Ви нічого не ввели');
  } else {
    const weight = Number(weightInput);
    const zone = Number(zoneInput);
    const orderSum = Number(sumInput);

    if (Number.isNaN(weight) || weight <= 0 || weight > 30) {
      console.log('Вага має бути від 0 до 30 кг');
    } else if (zone !== 1 && zone !== 2 && zone !== 3) {
      console.log('Зона доставки має бути 1, 2 або 3');
    } else if (Number.isNaN(orderSum) || orderSum < 0) {
      console.log('Некоректна сума замовлення');
    } else {
      const isUrgent = confirm('Потрібна термінова доставка?');

      if (orderSum >= 2000 && !isUrgent) {
        console.log('Вартість доставки: 0 грн');
      } else {
        let baseCost = 0;

        if (zone === 1) {
          baseCost = 60;
        } else if (zone === 2) {
          baseCost = 90;
        } else {
          baseCost = 120;
        }

        const extraWeightCost = weight > 2 ? Math.ceil(weight - 2) * 10 : 0;
        let totalCost = baseCost + extraWeightCost;

        if (isUrgent) {
          totalCost *= 1.5;
        }

        console.log(`Вартість доставки: ${totalCost} грн`);
      }
    }
  }
}

// ===== Завдання 17 =====
{
  const userInput = prompt('Оберіть: камінь, ножиці або папір:');

  if (userInput === null) {
    console.log('Гру скасовано');
  } else {
    const userChoice = userInput.trim().toLowerCase();

    if (userChoice !== 'камінь' && userChoice !== 'ножиці' && userChoice !== 'папір') {
      console.log('Некоректний вибір');
    } else {
      const random = Math.floor(Math.random() * 3);
      const computer = random === 0 ? 'камінь' : random === 1 ? 'ножиці' : 'папір';

      console.log(`Ви: ${userChoice}, Комп'ютер: ${computer}`);

      if (userChoice === computer) {
        console.log('Нічия');
      } else if (
        (userChoice === 'камінь' && computer === 'ножиці') ||
        (userChoice === 'ножиці' && computer === 'папір') ||
        (userChoice === 'папір' && computer === 'камінь')
      ) {
        console.log('Ви перемогли');
      } else {
        console.log("Переміг комп'ютер");
      }
    }
  }