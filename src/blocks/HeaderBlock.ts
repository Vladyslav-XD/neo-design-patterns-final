import { IBlock } from './BlockFactory';

export class HeaderBlock implements IBlock {
  constructor(private data: any) {}

  render(): HTMLElement {
    const section = document.createElement('header');
    section.innerHTML = `
      <h1>${this.data.fullName}</h1>
      <h2>${this.data.title}</h2>
      <p>Email: ${this.data.contacts.email}</p>
      <p>Phone: ${this.data.contacts.phone}</p>
      <p>Location: ${this.data.contacts.location}</p>
    `;
    return section;
  }
}
