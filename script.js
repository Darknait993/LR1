// 1. Вывод сообщения в консоль разработчика (проверка подключения)
console.log('Файл script.js успешно подключен и работает!');

// 2. Интерактивность: находим кнопку по её id
const button = document.getElementById('myButton');

// 3. Добавляем "слушатель событий": при клике на кнопку выполнится функция
if (button) {
    button.addEventListener('click', function() {
        alert('Привет! Это сообщение появилось благодаря JavaScript.');
        console.log('Пользователь нажал на кнопку!');
    });
}