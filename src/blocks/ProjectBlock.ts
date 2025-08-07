import { IBlock } from './BlockFactory';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class ProjectBlock implements IBlock {
  constructor(private data: any) {}

  render(): HTMLElement {
    const div = document.createElement('div');
    div.className = 'project';
    div.innerHTML = `<h3>${this.data.title}</h3><p>${this.data.description}</p>`;

    if (this.data.isRecent) {
      return new HighlightDecorator(div).getElement();
    }

    return div;
  }
}