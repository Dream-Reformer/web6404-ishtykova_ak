const filmsUrl = 'http://localhost:8000/films';
const refreshInterval = 5 * 60 * 1000;
const filmsBody = document.getElementById('films-body');
const tableStatus = document.getElementById('table-status');
const refreshButton = document.getElementById('refresh-films');
let isLoading = false;

async function loadFilms() {
    // Не начинаем второй запрос, пока не закончился предыдущий.
    if (isLoading) {
        return;
    }

    isLoading = true;
    refreshButton.disabled = true;
    tableStatus.classList.remove('table-status_error');
    tableStatus.textContent = 'Загрузка фильмов…';

    try {
        const response = await fetch(filmsUrl, { cache: 'no-store' });
        if (!response.ok) {
            throw new Error('HTTP ' + response.status);
        }

        const result = await response.json();
        if (!result || !Array.isArray(result.data)) {
            throw new Error('В ответе сервера отсутствует массив data.');
        }

        // Проверяем данные до очистки таблицы, чтобы не потерять старые строки.
        for (const film of result.data) {
            if (!film || typeof film.title !== 'string' ||
                typeof film.year !== 'string' || typeof film.description !== 'string') {
                throw new Error('Неверный формат данных фильма.');
            }
        }

        filmsBody.textContent = '';
        for (const film of result.data) {
            const row = document.createElement('tr');
            const titleCell = document.createElement('td');
            const yearCell = document.createElement('td');
            const descriptionCell = document.createElement('td');

            titleCell.className = 'film-table__cell';
            yearCell.className = 'film-table__cell film-table__cell_center';
            descriptionCell.className = 'film-table__cell';
            titleCell.textContent = film.title;
            yearCell.textContent = film.year;
            descriptionCell.textContent = film.description;

            row.append(titleCell, yearCell, descriptionCell);
            filmsBody.append(row);
        }

        if (result.data.length === 0) {
            tableStatus.textContent = 'Список фильмов на сервере пока пуст. Обновление выполняется каждые 5 минут.';
        } else {
            tableStatus.textContent = 'Таблица обновлена. Фильмов: ' + result.data.length + '. Автоматическое обновление — каждые 5 минут.';
        }
    } catch (error) {
        tableStatus.textContent = 'Не удалось обновить таблицу. Проверьте, запущен ли сервер. Ранее загруженные строки сохранены. Повторите попытку кнопкой или дождитесь автоматического обновления.';
        tableStatus.classList.add('table-status_error');
        console.error('Ошибка загрузки фильмов:', error);
    } finally {
        isLoading = false;
        refreshButton.disabled = false;
    }
}

refreshButton.addEventListener('click', loadFilms);
loadFilms();
setInterval(loadFilms, refreshInterval);
