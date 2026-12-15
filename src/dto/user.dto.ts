import { User } from '../models';

export class UserDto {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
  activated: boolean;
  role: string;

  constructor(model: User) {
    this.id = model.id;
    this.email = model.email;
    this.first_name = model.first_name;
    this.last_name = model.last_name;
    this.avatar = model.avatar;
    this.activated = model.activated;
    this.role = model.role;
  }
}