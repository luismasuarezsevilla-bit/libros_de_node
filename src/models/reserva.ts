import { Model, DataTypes } from 'sequelize';

import type {
  InferAttributes,
  InferCreationAttributes,
  CreationOptional
} from 'sequelize';
import sequelize from '../database/index.js';

class Reserva extends Model<InferAttributes<Reserva>, InferCreationAttributes<Reserva> >{
    declare id: CreationOptional<number>;
    declare estado: CreationOptional< 'pendiente' | 'completada' | 'cancelada'>;
    declare UsuarioId: number;
    declare LibroId: number;
}

Reserva.init(
  {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },

    UsuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    LibroId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    estado: {
      type: DataTypes.ENUM(
        'pendiente',
        'completada',
        'cancelada'
      ),
      allowNull: false,
      defaultValue: 'pendiente',
    },
   
  },
  {
    sequelize,
    modelName: 'Reserva',
  }
);

export default Reserva;
