import { Review } from '../models';

class ReviewRepository {
  async findAll() {
    return Review.findAll();
  }

  async findById(id: number) {
    return Review.findByPk(id);
  }

  async create(data: { product_id: number; user_id: number; text: string }) {
    return Review.create(data);
  }

  async update(id: number, data: Partial<Review>) {
    const review = await this.findById(id);
    if (review) {
      await review.update(data);
    }
    return review;
  }

  async delete(id: number) {
    const review = await this.findById(id);
    if (review) {
      await review.destroy();
    }
    return review;
  }
}

export default new ReviewRepository();