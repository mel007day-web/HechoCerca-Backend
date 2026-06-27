"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
exports.env = {
    PORT: Number(process.env.PORT) || 3000,
    DB_SERVER: process.env.DB_SERVER || 'localhost',
    DB_DATABASE: process.env.DB_DATABASE || '',
    DB_USER: process.env.DB_USER || '',
    DB_PASSWORD: process.env.DB_PASSWORD || '',
    DB_PORT: Number(process.env.DB_PORT) || 1433,
    JWT_SECRET: process.env.JWT_SECRET || '',
    JWT_EXPIRES: (process.env.JWT_EXPIRES || '8h')
};
