import { Model, DataTypes } from 'sequelize';
import sequelize from '../database/index.js';

class Libro extends Model {}

Libro.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    autor: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    disponible: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
      allowNull: false,
    },

    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: 'Libro',
    tableName: 'libros',
  }
);

export default Libro;