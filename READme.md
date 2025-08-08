# Resume Generator — Design Patterns Final Project

Цей проєкт демонструє генерацію HTML-резюме з файлу `resume.json`, використовуючи 5 класичних патернів проектування: **Facade**, **Template Method**, **Factory Method**, **Composite**, **Decorator**.

## 🔧 Як запустити
****
1. Встанови залежності:

   ```
   npm install
   ```

2. Запусти у режимі розробки:

   ```
   npm run dev
   ```

3. Відкрий браузер і перейдіть на [http://localhost:5173](http://localhost:5173)

> ⚠️ Переконайся, що файл `resume.json` знаходиться в корені проєкту або у `public/`.

---

## 🧩 Реалізація патернів

| Патерн              | Файл/Клас                        | Опис реалізації                                                                 |
|---------------------|----------------------------------|----------------------------------------------------------------------------------|
| **Facade**          | `ResumePage.ts`                  | Метод `init()` приховує складність завантаження, обробки та рендерингу          |
| **Template Method** | `AbstractImporter.ts`, `ResumeImporter.ts` | Базовий алгоритм: `validate()` → `map()` → `render()`                  |
| **Factory Method**  | `BlockFactory.ts`                | Метод `createBlock(type, model)` створює відповідний блок                       |
| **Composite**       | `ExperienceBlock.ts` + `ProjectBlock.ts` | Один досвід містить кілька проєктів, які рендеряться рекурсивно         |
| **Decorator**       | `HighlightDecorator.ts`          | Підсвічує проєкти з `isRecent: true`, додаючи CSS-клас `.highlight`            |

---

## ➕ Як додати новий блок (наприклад, `Certificates`)

1. **Створи новий блок** `CertificatesBlock.ts` у `src/blocks`:

   ```
   import { IBlock } from './BlockFactory';

   export class CertificatesBlock implements IBlock {
     constructor(private data: any[]) {}

     render(): HTMLElement {
       const section = document.createElement('section');
       section.innerHTML = `<h2>Certificates</h2>`;
       this.data.forEach(cert => {
         const div = document.createElement('div');
         div.textContent = `${cert.title} — ${cert.issuer} (${cert.year})`;
         section.appendChild(div);
       });
       return section;
     }
   }
   ```

2. **Онови тип `BlockType` у `BlockFactory.ts`:**

   ```
   export type BlockType = 'header' | 'summary' | 'experience' | 'education' | 'skills' | 'certificates';
   ```

3. **Імпортуй та додай у `createBlock()`:**

   ```
   case 'certificates':
     return new CertificatesBlock(model.certificates);
   ```

4. **Онови `resume.json`:**

   ```
   "certificates": [
     {
       "title": "Advanced React",
       "issuer": "Meta",
       "year": "2023"
     }
   ]
   ```

5. **Онови `ResumeModel.ts`:**

   ```
   export interface ResumeModel {
     ...
     certificates?: any[];
   }
   ```

6. **Додай тип `'certificates'` у масив `blockTypes` у `ResumeImporter.render()`**

---

## ✅ Вимоги виконано

- [x] П’ять патернів проектування реалізовано
- [x] Резюме генерується з `resume.json`
- [x] Підсвітка `isRecent` реалізована через декоратор
- [x] Блоки легко розширювані через Factory Method

---

👨‍💻 Розроблено як фінальний проєкт до курсу **"Design Patterns"**
