import { IBlock } from './BlockFactory';
import { HighlightDecorator } from '../decorators/HighlightDecorator';

export class ProjectBlock implements IBlock {
  constructor(private data: any) {}

  private pick(...candidates: Array<any>): string {
    for (const v of candidates) {
      if (typeof v === 'string' && v.trim()) return v.trim();
    }
    return '';
  }

  render(): HTMLElement {
    const div = document.createElement('div');
    div.className = 'project';

    const title = this.pick(
      this.data?.title,
      this.data?.role,
      this.data?.position,
      this.data?.company
    );

    const period = this.pick(
      this.data?.period,
      this.data?.date,
      this.data?.range
    );

    const description = this.pick(
      this.data?.description,
      this.data?.summary,
      this.data?.details,
      this.data?.responsibilities
    );

    const finalTitle = title || 'Experience item';
    const finalDescription =
      description ||
      [this.data?.company, this.data?.position, period]
        .filter(Boolean)
        .join(' • ') ||
      '';

    const h3 = document.createElement('h3');
    h3.textContent = finalTitle;
    div.appendChild(h3);

    if (finalDescription) {
      const p = document.createElement('p');
      p.textContent = finalDescription;
      div.appendChild(p);
    }

    if (this.data?.isRecent) {
      return new HighlightDecorator(div).getElement();
    }
    return div;
  }
}
