import sql from 'mssql';
import { env } from './environment';

const dbConfig: sql.config = {
  server: env.DB_SERVER,

  database: env.DB_DATABASE,

  user: env.DB_USER,

  password: env.DB_PASSWORD,

  port: env.DB_PORT,

  options: {
    encrypt: true,
    trustServerCertificate: false
  },

  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },

  connectionTimeout: 30000,

  requestTimeout: 30000
};

export const connectDatabase = async (): Promise<void> => {
  try {
    await sql.connect(dbConfig);
    console.log('✅ Base de datos conectada correctamente');
  } catch (error) {
    console.error('❌ Error conectando a SQL Server');
    console.error(error);
    process.exit(1);
  }
};

export default sql;
