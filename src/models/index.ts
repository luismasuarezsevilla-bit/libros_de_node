import usuario from './usuario.js';
import Libro from './libro.js';
import Reserva from './reserva.js';

usuario.hasMany(Reserva, {foreignKey: {allowNull: false}, onDelete: 'CASCADE'});
Reserva.belongsTo(usuario, {foreignKey: {allowNull: false}, onDelete: 'CASCADE'});

Libro.hasMany(Reserva, {foreignKey: {allowNull: false}, onDelete: 'CASCADE'});
Reserva.belongsTo(Libro, {foreignKey: {allowNull: false}, onDelete: 'CASCADE'});


export { usuario, Libro, Reserva };