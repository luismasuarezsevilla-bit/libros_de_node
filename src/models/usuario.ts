import { Model, DataTypes } from 'sequelize';
import sequelize from '../database/index.js';

class Usuario extends Model {}

Usuario.init(
  {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey: true,
    },

    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
  },
  {
    sequelize,
    modelName: 'Usuario',
    tableName: 'usuarios',
  }
);

export default Usuario;
