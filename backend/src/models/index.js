const sequelize = require('../config/database');
const Manufacturer = require('./Manufacturer');
const Product = require('./Product');
const User = require('./User');
const Order = require('./Order');

/**
 * Inicializa y exporta la instancia de Sequelize, los modelos y sus asociaciones 1:N.
 */
// 1:N Fabricante -> Productos
Manufacturer.hasMany(Product, {
  foreignKey: 'manufacturerId',
  as: 'products',
});

Product.belongsTo(Manufacturer, {
  foreignKey: 'manufacturerId',
  as: 'manufacturer',
});

// 1:N Usuario -> Pedidos
User.hasMany(Order, {
  foreignKey: 'userId',
  as: 'orders',
});

Order.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user',
});

module.exports = {
  sequelize,
  Manufacturer,
  Product,
  User,
  Order,
};