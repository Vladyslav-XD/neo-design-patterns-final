import { IBlock } from './BlockFactory';
import { ProjectBlock } from './ProjectBlock';

export class ExperienceBlock implements IBlock {
  constructor(private data: any[]) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = 'Experience';
    section.appendChild(title);

    for (const project of this.data) {
      const block = new ProjectBlock(project);
      section.appendChild(block.render());
    }

    return section;
  }
}