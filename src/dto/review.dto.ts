import { Review } from '../models';

export class ReviewDto {
  id: number;
  product_id: number;
  user_id: number;
  text: string;

  constructor(model: Review) {
    this.id = model.id;
    this.product_id = model.product_id;
    this.user_id = model.user_id;
    this.text = model.text;
  }
}