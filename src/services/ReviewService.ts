import reviewRepository from '../repositories/ReviewRepository';
import { ReviewDto } from '../dto/review.dto';

class ReviewService {
  async getAll() {
    const reviews = await reviewRepository.findAll();
    return reviews.map((r) => new ReviewDto(r));
  }

  async getOne(id: number) {
    const review = await reviewRepository.findById(id);
    if (!review) throw new Error('Review not found');
    return new ReviewDto(review);
  }

  async create(data: { product_id: number; user_id: number; text: string }) {
    const review = await reviewRepository.create(data);
    return new ReviewDto(review);
  }

  async update(id: number, data: Partial<{ product_id: number; user_id: number; text: string }>) {
    const review = await reviewRepository.update(id, data);
    if (!review) throw new Error('Review not found');
    return new ReviewDto(review);
  }

  async delete(id: number) {
    const review = await reviewRepository.delete(id);
    if (!review) throw new Error('Review not found');
    return { message: 'Review deleted successfully' };
  }
}

export default new ReviewService();