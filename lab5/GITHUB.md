# Как загрузить ЛР5 на GitHub

Ниже приведены команды подготовки и отправки ЛР5. Создание pull request и слияние выполняются отдельно на GitHub после отправки ветки.

Папки `lab4` и `lab5` уже лежат рядом. Чтобы отправить папку `lab5` в корень репозитория на GitHub, используем `WEB` как корень локального репозитория. Сайты не нужно копировать или перемещать. Существующий локальный репозиторий внутри `lab4` остаётся на месте.

Итоговая структура:

```text
WEB/
├── .git/
├── lab2/
├── lab3/
├── lab4/
├── lab5/
└── README.md
```

## 1. Открыть папку WEB

```powershell
cd 'C:\Users\1\OneDrive\Документы\уник\WEB'
```

## 2. Подключить WEB к существующему репозиторию GitHub

```powershell
git init -b lab5
git remote add origin https://github.com/Dream-Reformer/web6404-ishtykova_ak.git
git fetch origin
git reset --mixed origin/main
```

Эти команды рассчитаны на текущее состояние: в `WEB` ещё нет собственной папки `.git`, а ветка `lab5` на GitHub ещё не создана. Выполняйте настройку один раз.

`git init` создаёт служебную папку `.git`, а `git fetch` получает историю и сведения о ветках без копирования файлов сайта. `git reset --mixed origin/main` устанавливает для новой ветки `lab5` основу из `main` и подготавливает индекс Git. Режим `--mixed` сохраняет все существующие файлы на диске. Файлы из `lab4` и готовая `lab5` не перемещаются и не заменяются.

## 3. Подготовить корневой README

Возьмите README из актуальной `main` и добавьте подготовленный раздел ЛР5. Команды обновят только `WEB\README.md`:

```powershell
git show origin/main:README.md | Set-Content -LiteralPath '.\README.md' -Encoding utf8
Get-Content -LiteralPath '.\lab5\README-section.md' -Raw -Encoding utf8 | Add-Content -LiteralPath '.\README.md' -Encoding utf8
```

В результате описания предыдущих работ из `main` сохранятся, а после них появится раздел ЛР5. Если в `main` раздел ЛР5 уже есть, обновите его вручную вместо добавления второго экземпляра.

## 4. Проверить сайт

Из корня репозитория (`WEB`) запустите:

```powershell
npx --yes mock-json-server@1.3.6 lab5/data.json --port=8000
```

Оставьте терминал работающим и откройте `WEB\lab5\index.html` в браузере. Проверьте форму и таблицу по `lab5/README.md`. После проверки остановите сервер через Ctrl+C. Если такой сервер уже работает в другом терминале, сначала остановите его, чтобы освободить порт 8000.

## 5. Просмотреть изменения и сделать коммит

```powershell
git status
git diff -- README.md
git add -- lab5 README.md
git diff --cached --stat
git diff --cached --check
git commit -m "Добавлена лабораторная работа № 5: события и асинхронные запросы"
```

В `WEB` находятся и другие учебные папки, поэтому `git status` может показать дополнительные отличия от `main`. Команда `git add -- lab5 README.md` добавляет в коммит только ЛР5 и README. Проверьте это по `git diff --cached --stat`. Вложенный репозиторий `lab4` в этот коммит не включается.

Если Git впервые просит указать автора, задайте свои реальные данные для этого репозитория и повторите коммит:

```powershell
git config user.name 'Ваше имя'
git config user.email 'Ваш email, связанный с GitHub'
```

## 6. Отправить ветку

```powershell
git push -u origin lab5
```

## 7. Создать pull request и выполнить слияние

1. Откройте [репозиторий на GitHub](https://github.com/Dream-Reformer/web6404-ishtykova_ak).
2. Нажмите **Compare & pull request** для `lab5`. Если кнопки нет: **Pull requests → New pull request**.
3. Установите **base: main**, **compare: lab5**.
4. Укажите заголовок `Лабораторная работа № 5: события и асинхронность`.
5. В описание вставьте текст:

   ```text
   Добавлена папка lab5 с доработанным сайтом из ЛР4.
   Реализованы проверка формы при вводе, POST после валидации,
   загрузка таблицы через GET с обработкой ошибок и обновление раз в 5 минут.
   Добавлены data.json для mock-json-server и описание запуска в README.
   ```

6. Нажмите **Create pull request**, проверьте вкладку **Files changed**.
7. Когда работа готова к слиянию, нажмите **Merge pull request → Confirm merge**. Если преподаватель должен сначала проверить PR, дождитесь проверки.

## 8. Получить сведения о результате слияния

```powershell
git fetch origin
```

Готовая работа остаётся в `WEB\lab5`, рядом с `WEB\lab4`. На GitHub в основной ветке после слияния появится папка `lab5` и обновлённый README.
