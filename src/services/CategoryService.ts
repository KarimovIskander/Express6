import categoryRepository from '../repositories/CategoryRepository';
import { CategoryDto } from '../dto/category.dto';

class CategoryService {
  async getAll() {
    const categories = await categoryRepository.findAll();
    return categories.map((c) => new CategoryDto(c));
  }

  async getOne(id: number) {
    const category = await categoryRepository.findById(id);
    if (!category) throw new Error('Category not found');
    return new CategoryDto(category);
  }

  async create(data: { name: string; description?: string }) {
    const category = await categoryRepository.create(data);
    return new CategoryDto(category);
  }

  async update(id: number, data: Partial<{ name: string; description: string }>) {
    const category = await categoryRepository.update(id, data);
    if (!category) throw new Error('Category not found');
    return new CategoryDto(category);
  }

  async delete(id: number) {
    const category = await categoryRepository.delete(id);
    if (!category) throw new Error('Category not found');
    return { message: 'Category deleted successfully' };
  }
}

export default new CategoryService();