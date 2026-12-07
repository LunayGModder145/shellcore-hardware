const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

/**
 * Modelo Sequelize para fabricantes de hardware y audio (`manufacturers`).
 */
const Manufacturer = sequelize.define('Manufacturer', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  // Nombre único del fabricante (ej. NVIDIA, Rode Microphones)
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  // Identificador fiscal único
  cif: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  address: {
    type: DataTypes.STRING,
    allowNull: false,
  },
}, {
  tableName: 'manufacturers',
  timestamps: true,
});

module.exports = Manufacturer;