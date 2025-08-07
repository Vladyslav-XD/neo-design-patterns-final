import { AbstractImporter } from './AbstractImporter';
import { ResumeModel } from '../models/ResumeModel';
import { BlockFactory } from '../blocks/BlockFactory';

export class ResumeImporter extends AbstractImporter {
  protected validate(raw: any) {
    const required = ['header', 'summary', 'experience', 'education', 'skills'];
    for (const field of required) {
      if (!raw[field]) throw new Error(`Missing required section: ${field}`);
    }
  }

  protected map(raw: any): ResumeModel {
    return raw as ResumeModel; 
  }

  protected render(model: ResumeModel) {
    const container = document.getElementById('resume-content');
    if (!container) return;
  
    const factory = new BlockFactory();
    const blockTypes: ('header' | 'summary' | 'experience' | 'education' | 'skills')[] = [
      'header',
      'summary',
      'experience',
      'education',
      'skills',
    ];
  
    for (const type of blockTypes) {
      const element = factory.createBlock(type, model).render(); 
      container.appendChild(element);
    }
  }
  
}