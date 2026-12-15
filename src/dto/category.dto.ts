import { Category } from '../models';

export class CategoryDto {
  id: number;
  name: string;
  description: string;

  constructor(model: Category) {
    this.id = model.id;
    this.name = model.name;
    this.description = model.description;
  }
}