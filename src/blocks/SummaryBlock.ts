import { IBlock } from './BlockFactory';

export class SummaryBlock implements IBlock {
  constructor(private data: { text: string }) {}

  render(): HTMLElement {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    title.textContent = 'Summary';

    const p = document.createElement('p');
    p.textContent = this.data.text;

    section.appendChild(title);
    section.appendChild(p);

    return section;
  }
}
