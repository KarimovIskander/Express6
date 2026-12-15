import { Product } from '../models';

class ProductRepository {
  async findAll() {
    return Product.findAll();
  }

  async findById(id: number) {
    return Product.findByPk(id);
  }

  async create(data: {
    name: string;
    image?: string;
    description?: string;
    price: number;
    category_id: number;
    stock_quantity?: number;
  }) {
    return Product.create(data);
  }

  async update(id: number, data: Partial<Product>) {
    const product = await this.findById(id);
    if (product) {
      await product.update(data);
    }
    return product;
  }

  async delete(id: number) {
    const product = await this.findById(id);
    if (product) {
      await product.destroy();
    }
    return product;
  }
}

export default new ProductRepository();