const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define(
    'Order',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      orderNumber: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
      },
      items: {
        type: DataTypes.JSONB,
        allowNull: false,
        defaultValue: []
      },
      totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
      },
      estimatedDeliveryMinutes: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      status: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'CONFIRMED_SIMULATED',
      },
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false, 
        references: {
            model: 'users',
        key: 'id',
      },
    },
  },
  {
    tableName: 'orders',
    timestamps: true,
  }
);

module.exports = Order;

















