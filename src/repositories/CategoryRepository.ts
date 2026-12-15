import { Category } from '../models';

class CategoryRepository {
  async findAll() {
    return Category.findAll();
  }

  async findById(id: number) {
    return Category.findByPk(id);
  }

  async create(data: { name: string; description?: string }) {
    return Category.create(data);
  }

  async update(id: number, data: Partial<Category>) {
    const category = await this.findById(id);
    if (category) {
      await category.update(data);
    }
    return category;
  }

  async delete(id: number) {
    const category = await this.findById(id);
    if (category) {
      await category.destroy();
    }
    return category;
  }
}

export default new CategoryRepository();