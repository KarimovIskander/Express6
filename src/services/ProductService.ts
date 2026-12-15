import productRepository from '../repositories/ProductRepository';
import { ProductDto } from '../dto/product.dto';

class ProductService {
  async getAll() {
    const products = await productRepository.findAll();
    return products.map((p) => new ProductDto(p));
  }

  async getOne(id: number) {
    const product = await productRepository.findById(id);
    if (!product) throw new Error('Product not found');
    return new ProductDto(product);
  }

  async create(data: {
    name: string;
    image?: string;
    description?: string;
    price: number;
    category_id: number;
    stock_quantity?: number;
  }) {
    const product = await productRepository.create(data);
    return new ProductDto(product);
  }

  async update(
    id: number,
    data: Partial<{
      name: string;
      image: string;
      description: string;
      price: number;
      category_id: number;
      stock_quantity: number;
    }>
  ) {
    const product = await productRepository.update(id, data);
    if (!product) throw new Error('Product not found');
    return new ProductDto(product);
  }

  async delete(id: number) {
    const product = await productRepository.delete(id);
    if (!product) throw new Error('Product not found');
    return { message: 'Product deleted successfully' };
  }
}

export default new ProductService();