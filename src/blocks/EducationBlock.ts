import { IBlock } from './BlockFactory';

export class EducationBlock implements IBlock {
  constructor(private data: any[]) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = 'Education';
    section.appendChild(title);

    for (const edu of this.data) {
      const div = document.createElement('div');
      div.innerHTML = `<strong>${edu.degree}</strong>, ${edu.institution} (${edu.year})`;
      section.appendChild(div);
    }

    return section;
  }
}