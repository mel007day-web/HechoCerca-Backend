"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUserByEmail = void 0;
const database_1 = __importDefault(require("../../config/database"));
const findUserByEmail = async (email) => {
    const result = await database_1.default.query `
        SELECT
            id_usuario,
            nombre_usuario,
            correo,
            password_hash,
            rol
        FROM Usuarios
        WHERE correo = ${email}
    `;
    if (result.recordset.length === 0) {
        return null;
    }
    return result.recordset[0];
};
exports.findUserByEmail = findUserByEmail;
