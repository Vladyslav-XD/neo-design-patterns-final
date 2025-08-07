import { IBlock } from './BlockFactory';
import { Skills } from '../models/ResumeModel';

export class SkillsBlock implements IBlock {
  constructor(private data: Skills) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    section.innerHTML = `<h2>Skills</h2>`;

    const renderCategory = (label: string, items: string[]) => {
      const h3 = document.createElement('h3');
      h3.textContent = label;
      section.appendChild(h3);

      const ul = document.createElement('ul');
      for (const skill of items) {
        const li = document.createElement('li');
        li.textContent = skill;
        ul.appendChild(li);
      }
      section.appendChild(ul);
    };

    renderCategory('Core', this.data.core);
    renderCategory('Tools', this.data.tools);
    renderCategory('Languages', this.data.languages);

    return section;
  }
}
