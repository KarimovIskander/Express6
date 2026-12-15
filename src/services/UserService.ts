import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { v4 } from 'uuid';
import userRepository from '../repositories/UserRepository';
import MailService from './MailService';
import { UserDto } from '../dto/user.dto';

class UserService {
  private generateToken(id: number, email: string, role: string) {
    return jwt.sign({ id, email, role }, String(process.env.PRIVATEKEY), {
      expiresIn: '10h',
    });
  }

  private generateResetToken(id: number, email: string, role: string) {
    return jwt.sign({ id, email, role }, String(process.env.RESET_PASSWORD_KEY), {
      expiresIn: '1h',
    });
  }

  async registration(
    email: string,
    password: string,
    first_name?: string,
    last_name?: string,
    avatar?: string
  ) {
    const candidate = await userRepository.findByEmail(email);
    if (candidate) {
      throw new Error('Пользователь с таким Email уже зарегистрирован');
    }
    const activationLink = v4();
    const hashedPassword = await bcrypt.hash(password, 3);
    const user = await userRepository.create({
      email,
      password: hashedPassword,
      first_name,
      last_name,
      avatar: avatar || '/uploads/default-avatar.png',
      activationLink,
      role: 'USER',
    });
    MailService.sendActivationLink(
      user.email,
      `http://${process.env.HOST || 'localhost'}:${process.env.PORT || 3000}/api/users/activate/${activationLink}`
    );
    const token = this.generateToken(user.id, user.email, user.role);
    return { token, user: new UserDto(user) };
  }

  async login(email: string, password: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Пользователь с таким email не зарегистрирован!');
    }
    const isPassEquals = await bcrypt.compare(password, user.password);
    if (!isPassEquals) {
      throw new Error('Вы ввели неверный пароль');
    }
    const token = this.generateToken(user.id, user.email, user.role);
    return { token, user: new UserDto(user) };
  }

  async activate(link: string) {
    const user = await userRepository.activate(link);
    if (!user) {
      throw new Error('Некорректная ссылка активации');
    }
    return new UserDto(user);
  }

  async forgotPassword(email: string) {
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('Пользователь с таким email не зарегистрирован');
    }
    const resetToken = this.generateResetToken(user.id, user.email, user.role);
    await userRepository.updateResetToken(email, resetToken);
    const resetLink = `http://${process.env.HOST || 'localhost'}:${process.env.PORT || 3000}/api/users/reset-password/${resetToken}`;
    MailService.sendPasswordRecoveryLink(user.email, resetLink);
    return 'Ссылка на восстановление пароля отправлена на Ваш email';
  }

  async resetPassword(token: string, password: string) {
    try {
      jwt.verify(token, String(process.env.RESET_PASSWORD_KEY));
      const hashedPassword = await bcrypt.hash(password, 3);
      await userRepository.updatePassword(token, hashedPassword);
      return 'Пароль успешно изменен!';
    } catch {
      throw new Error('Полученный токен не валиден');
    }
  }

  async getAll() {
    const users = await userRepository.findAll();
    return users.map((u) => new UserDto(u));
  }

  async getOne(id: number) {
    const user = await userRepository.findById(id);
    if (!user) throw new Error('User not found');
    return new UserDto(user);
  }

  async create(data: {
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
    avatar?: string;
    role?: string;
  }) {
    const user = await userRepository.create(data);
    return new UserDto(user);
  }

  async update(id: number, data: Partial<{
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    avatar: string;
    activated: boolean;
    role: string;
  }>) {
    const user = await userRepository.update(id, data);
    if (!user) throw new Error('User not found');
    return new UserDto(user);
  }

  async delete(id: number) {
    const user = await userRepository.delete(id);
    if (!user) throw new Error('User not found');
    return { message: 'User deleted successfully' };
  }
}

export default new UserService();