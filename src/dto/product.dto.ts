import { Product } from '../models';

export class ProductDto {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  category_id: number;
  stock_quantity: number;

  constructor(model: Product) {
    this.id = model.id;
    this.name = model.name;
    this.image = model.image;
    this.description = model.description;
    this.price = Number(model.price);
    this.category_id = model.category_id;
    this.stock_quantity = model.stock_quantity;
  }
}