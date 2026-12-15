import { User } from '../models';

class UserRepository {
  async findAll() {
    return User.findAll();
  }

  async findById(id: number) {
    return User.findByPk(id);
  }

  async findByEmail(email: string) {
    return User.findOne({ where: { email } });
  }

  async findByActivationLink(link: string) {
    return User.findOne({ where: { activationLink: link } });
  }

  async findByResetToken(token: string) {
    return User.findOne({ where: { resetToken: token } });
  }

  async create(data: {
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
    activationLink?: string;
    role?: string;
  }) {
    return User.create(data);
  }

  async update(id: number, data: Partial<User>) {
    const user = await this.findById(id);
    if (user) {
      await user.update(data);
    }
    return user;
  }

  async delete(id: number) {
    const user = await this.findById(id);
    if (user) {
      await user.destroy();
    }
    return user;
  }

  async activate(link: string) {
    const user = await this.findByActivationLink(link);
    if (user) {
      user.activated = true;
      await user.save();
    }
    return user;
  }

  async updateResetToken(email: string, token: string) {
    const user = await this.findByEmail(email);
    if (user) {
      user.resetToken = token;
      await user.save();
    }
    return user;
  }

  async updatePassword(token: string, hashedPassword: string) {
    const user = await this.findByResetToken(token);
    if (user) {
      user.password = hashedPassword;
      user.resetToken = null;
      await user.save();
    }
    return user;
  }
}

export default new UserRepository();