"use strict";

var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};

Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = void 0;

const mssql_1 = __importDefault(require("mssql"));
const environment_1 = require("./environment");

const dbConfig = {
    server: environment_1.env.DB_SERVER,
    database: environment_1.env.DB_DATABASE,
    user: environment_1.env.DB_USER,
    password: environment_1.env.DB_PASSWORD,
    port: Number(environment_1.env.DB_PORT), // 🔥 FIX importante

    options: {
        encrypt: true,               // 🔥 OBLIGATORIO PARA AZURE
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

const connectDatabase = async () => {
    try {
        await mssql_1.default.connect(dbConfig);
        console.log('✅ Base de datos conectada correctamente');
    }
    catch (error) {
        console.error('❌ Error conectando a SQL Server');
        console.error(error);
        process.exit(1);
    }
};

exports.connectDatabase = connectDatabase;
exports.default = mssql_1.default;