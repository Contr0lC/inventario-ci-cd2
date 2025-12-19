const app = require('./app');
const sequelize = require('./config/database');

const PORT = process.env.PORT || 3001;

async function startServer() {
    try {
        await sequelize.sync();
        console.log('Base de datos conectada');

        app.listen(PORT, () => {
            console.log(`Servidor corriendo en puerto ${PORT}`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
    }
}

startServer();
