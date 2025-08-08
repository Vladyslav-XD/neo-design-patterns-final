import { IBlock } from './BlockFactory';
import { ProjectBlock } from './ProjectBlock';

export class ExperienceBlock implements IBlock {
  constructor(private data: any[]) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = 'Experience';
    section.appendChild(title);

    const items = Array.isArray(this.data) ? this.data.filter(Boolean) : [];

    if (items.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'muted';
      empty.textContent = 'No experience yet';
      section.appendChild(empty);
      return section;
    }

    for (const item of items) {
      const block = new ProjectBlock(item);
      const el = block.render();
      if (el && el.childNodes.length > 0) {
        section.appendChild(el);
      } else {
        const fallback = document.createElement('div');
        fallback.className = 'project';
        const h3 = document.createElement('h3');
        h3.textContent = 'Experience item';
        fallback.appendChild(h3);
        section.appendChild(fallback);
      }
    }

    return section;
  }
}
