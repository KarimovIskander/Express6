import { DataTypes, Model, Optional } from 'sequelize';
import { seq } from '../config/db';

// ============ USER ============
interface UserAttributes {
  id: number;
  email: string;
  password: string;
  first_name: string;
  last_name: string;
  avatar: string;
  activationLink: string;
  activated: boolean;
  resetToken: string | null;
  role: string;
}

interface UserCreationAttributes
  extends Optional<
    UserAttributes,
    | 'id'
    | 'activated'
    | 'resetToken'
    | 'role'
    | 'first_name'
    | 'last_name'
    | 'avatar'
    | 'activationLink'
  > {}

class User
  extends Model<UserAttributes, UserCreationAttributes>
  implements UserAttributes
{
  public id!: number;
  public email!: string;
  public password!: string;
  public first_name!: string;
  public last_name!: string;
  public avatar!: string;
  public activationLink!: string;
  public activated!: boolean;
  public resetToken!: string | null;
  public role!: string;
}

User.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    password: { type: DataTypes.STRING, allowNull: false },
    first_name: { type: DataTypes.STRING },
    last_name: { type: DataTypes.STRING },
    avatar: { type: DataTypes.STRING },
    activationLink: { type: DataTypes.STRING },
    activated: { type: DataTypes.BOOLEAN, defaultValue: false },
    resetToken: { type: DataTypes.STRING, allowNull: true },
    role: { type: DataTypes.STRING, defaultValue: 'USER' },
  },
  { sequelize: seq, modelName: 'User', tableName: 'Users' }
);

// ============ CATEGORY ============
interface CategoryAttributes {
  id: number;
  name: string;
  description: string;
}

interface CategoryCreationAttributes
  extends Optional<CategoryAttributes, 'id' | 'description'> {}

class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  public id!: number;
  public name!: string;
  public description!: string;
}

Category.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
  },
  { sequelize: seq, modelName: 'Category', tableName: 'Categories' }
);

// ============ PRODUCT ============
interface ProductAttributes {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
  category_id: number;
  stock_quantity: number;
}

interface ProductCreationAttributes
  extends Optional<
    ProductAttributes,
    'id' | 'image' | 'description' | 'stock_quantity'
  > {}

class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  public id!: number;
  public name!: string;
  public image!: string;
  public description!: string;
  public price!: number;
  public category_id!: number;
  public stock_quantity!: number;
}

Product.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    image: { type: DataTypes.STRING },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    category_id: { type: DataTypes.INTEGER, allowNull: false },
    stock_quantity: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { sequelize: seq, modelName: 'Product', tableName: 'Products' }
);

// ============ ORDER ============
interface OrderAttributes {
  id: number;
  user_id: number;
  status: string;
  total_price: number;
}

interface OrderCreationAttributes
  extends Optional<OrderAttributes, 'id' | 'status' | 'total_price'> {}

class Order
  extends Model<OrderAttributes, OrderCreationAttributes>
  implements OrderAttributes
{
  public id!: number;
  public user_id!: number;
  public status!: string;
  public total_price!: number;
}

Order.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: 'pending' },
    total_price: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  },
  { sequelize: seq, modelName: 'Order', tableName: 'Orders' }
);

// ============ ORDER ITEM ============
interface OrderItemAttributes {
  id: number;
  order_id: number;
  product_id: number;
  price_at_the_time: number;
  quantity: number;
}

interface OrderItemCreationAttributes
  extends Optional<OrderItemAttributes, 'id'> {}

class OrderItem
  extends Model<OrderItemAttributes, OrderItemCreationAttributes>
  implements OrderItemAttributes
{
  public id!: number;
  public order_id!: number;
  public product_id!: number;
  public price_at_the_time!: number;
  public quantity!: number;
}

OrderItem.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    order_id: { type: DataTypes.INTEGER, allowNull: false },
    product_id: { type: DataTypes.INTEGER, allowNull: false },
    price_at_the_time: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
  },
  { sequelize: seq, modelName: 'OrderItem', tableName: 'OrderItems' }
);

// ============ REVIEW ============
interface ReviewAttributes {
  id: number;
  product_id: number;
  user_id: number;
  text: string;
}

interface ReviewCreationAttributes
  extends Optional<ReviewAttributes, 'id'> {}

class Review
  extends Model<ReviewAttributes, ReviewCreationAttributes>
  implements ReviewAttributes
{
  public id!: number;
  public product_id!: number;
  public user_id!: number;
  public text!: string;
}

Review.init(
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    product_id: { type: DataTypes.INTEGER, allowNull: false },
    user_id: { type: DataTypes.INTEGER, allowNull: false },
    text: { type: DataTypes.TEXT, allowNull: false },
  },
  { sequelize: seq, modelName: 'Review', tableName: 'Reviews' }
);

// ============ ASSOCIATIONS ============
Category.hasMany(Product, { foreignKey: 'category_id' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

User.hasMany(Order, { foreignKey: 'user_id' });
Order.belongsTo(User, { foreignKey: 'user_id' });

Order.hasMany(OrderItem, { foreignKey: 'order_id' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id' });

Product.hasMany(OrderItem, { foreignKey: 'product_id' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id' });

User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

Product.hasMany(Review, { foreignKey: 'product_id' });
Review.belongsTo(Product, { foreignKey: 'product_id' });

// EXPORT 
export { User, Category, Product, Order, OrderItem, Review };