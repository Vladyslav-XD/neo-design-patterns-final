import { ResumeModel } from '../models/ResumeModel';

export abstract class AbstractImporter {
  process(raw: any) {
    this.validate(raw);
    const mapped = this.map(raw);
    this.render(mapped);
  }

  protected abstract validate(raw: any): void;
  protected abstract map(raw: any): ResumeModel;
  protected abstract render(model: ResumeModel): void;
}