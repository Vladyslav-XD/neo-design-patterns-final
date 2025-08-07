export class HighlightDecorator {
    constructor(private element: HTMLElement) {
        this.element.classList.add('highlight');
    }

    getElement(): HTMLElement {
        return this.element;
    }
}