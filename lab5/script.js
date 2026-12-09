class FilmRecommendation {
    constructor(visitorName, filmTitle, releaseYear, hasWatched) {
        this.visitorName = visitorName;
        this.filmTitle = filmTitle;
        this.releaseYear = releaseYear;
        this.hasWatched = hasWatched;
    }

    printToConsole() {
        console.log(`Рекомендация фильма: «${this.filmTitle}» (${this.releaseYear})`);
        console.log(`Автор: ${this.visitorName}`);
        console.log(`Уже смотрел: ${this.hasWatched ? 'да' : 'нет'}`);
    }
}

const form = document.getElementById('film-form');
const filmStatus = document.getElementById('film-status');
const filmFields = document.getElementById('film-fields');
const sendButton = document.getElementById('send-button');
const visitorName = form.elements.visitorName;
const filmTitle = form.elements.filmTitle;
const releaseYear = form.elements.releaseYear;
let isSending = false;

// Одна функция используется и при вводе, и перед отправкой формы.
function validateField(field) {
    const value = field.value.trim();
    const hint = document.getElementById(field.name + '-hint');
    let message = '';

    if (value === '') {
        message = 'Заполните это поле.';
    } else if (field === visitorName && (value.length < 2 || value.length > 60)) {
        message = 'Имя должно содержать от 2 до 60 символов.';
    } else if (field === filmTitle && (value.length < 2 || value.length > 120)) {
        message = 'Название должно содержать от 2 до 120 символов.';
    } else if (field === releaseYear) {
        const year = Number(value);
        if (year % 1 !== 0 || year < 1900 || year > 2100) {
            message = 'Введите целый год от 1900 до 2100.';
        }
    }

    if (message !== '') {
        hint.textContent = message;
        hint.classList.add('film-form__hint_error');
        field.classList.add('film-form__input_error');
        field.setAttribute('aria-invalid', 'true');
        return false;
    }

    hint.textContent = 'Поле заполнено верно.';
    hint.classList.remove('film-form__hint_error');
    field.classList.remove('film-form__input_error');
    field.setAttribute('aria-invalid', 'false');
    return true;
}

for (const field of [visitorName, filmTitle, releaseYear]) {
    field.addEventListener('input', function () {
        validateField(field);
        filmStatus.textContent = '';
    });
    field.addEventListener('blur', function () {
        validateField(field);
    });
}

form.addEventListener('submit', async function (event) {
    event.preventDefault();
    if (isSending) {
        return;
    }

    // Проверяем все поля, чтобы сразу показать все подсказки.
    const nameIsValid = validateField(visitorName);
    const titleIsValid = validateField(filmTitle);
    const yearIsValid = validateField(releaseYear);
    filmStatus.classList.remove('film-form__status_error');

    if (!nameIsValid || !titleIsValid || !yearIsValid) {
        filmStatus.textContent = 'Исправьте ошибки в форме перед отправкой.';
        filmStatus.classList.add('film-form__status_error');
        return;
    }

    const recommendation = new FilmRecommendation(
        visitorName.value.trim(),
        filmTitle.value.trim(),
        Number(releaseYear.value),
        form.elements.hasWatched.checked
    );
    recommendation.printToConsole();

    isSending = true;
    filmFields.disabled = true;
    sendButton.textContent = 'Отправка…';
    filmStatus.textContent = 'Отправляем рекомендацию…';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(recommendation)
        });

        // fetch не считает ответы 404 и 500 сетевыми ошибками.
        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        filmStatus.textContent = 'Рекомендация отправлена. Учебный сервер ответил успешно.';
    } catch (error) {
        filmStatus.textContent = 'Не удалось отправить рекомендацию. Проверьте, запущен ли сервер, и попробуйте снова. Данные оставлены в форме.';
        filmStatus.classList.add('film-form__status_error');
        console.error('Ошибка отправки рекомендации:', error);
    } finally {
        isSending = false;
        filmFields.disabled = false;
        sendButton.textContent = 'Отправить рекомендацию';
    }
});
