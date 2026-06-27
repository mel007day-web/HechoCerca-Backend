import app from './app';
import { env } from './config/environment';
import { connectDatabase } from './config/database';

const startServer = async () => {

    await connectDatabase();

    app.listen(env.PORT, () => {

        console.log(`🚀 Servidor ejecutándose en http://localhost:${env.PORT}`);

    });

};

startServer();