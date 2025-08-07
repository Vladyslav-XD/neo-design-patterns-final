import { ResumeImporter } from '../importer/ResumeImporter';

export class ResumePage {
  async init(jsonPath: string) {
    const response = await fetch(jsonPath);
    const data = await response.json();

    const importer = new ResumeImporter();
    importer.process(data);
  }
}