import Sequelize  from './index.js';
import '../models/libro.js'
import '../models/usuario.js'
import '../models/reserva.js'

async function syncDatabase() {
    try {
        await Sequelize.sync({ alter: true });
        console.log('Base de datos sincronizada.');
        process.exit(0);
    }catch ( error ) {
        console.error('Error sincronizando la base de datos:', error);
    }
}

syncDatabase();