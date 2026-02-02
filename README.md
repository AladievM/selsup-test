# ModelEditor demo (React + TypeScript + Vite)

Небольшой демо‑проект с компонентом `ModelEditor`, который:

- **отрисовывает поля по списку `params`**,  
- **инициализируется из `model.paramValues`**,  
- **через `ref.getModel()` возвращает актуальную модель после изменений**.

## Запуск проекта

```bash
npm install
npm run dev
```

Dev‑сервер Vite по умолчанию поднимается на `http://localhost:5173/`.

## Тесты

В проекте настроен **Vitest + React Testing Library**.

Тесты для `ModelEditor` находятся в файле `src/ModelEditor.test.tsx` и покрывают:

- **отображение полей по `params`** (проверяются лейблы и инпуты),
- **корректную инициализацию из `model.paramValues`**,
- **корректный результат `getModel()` после изменения значений в форме**.

### Запуск тестов

```bash
npm run test:run
```

Пример текстового вывода успешного прогона тестов:

```text
> npm run test:run

> selsup-test@0.0.0 test:run
> vitest run

 RUN  v2.1.9 C:/Projects/selsup-test
 ✓ src/ModelEditor.test.tsx (3 tests)

 Test Files  1 passed (1)
      Tests  3 passed (3)
   Duration  X.XXs
```
