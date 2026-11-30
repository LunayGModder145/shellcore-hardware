const sequelize = require('../config/database');
const Manufacturer = require('./Manufacturer');
const Product = require('./Product');

Manufacturer.hasMany(Product, {
  foreignKey: 'manufacturerId',
  as: 'products',
  onDelete: 'RESTRICT',
  onUpdate: 'CASCADE',
});

Product.belongsTo(Manufacturer, {
  foreignKey: 'manufacturerId',
  as: 'manufacturer',
});

module.exports = {
  sequelize,
  Manufacturer,
  Product,
};