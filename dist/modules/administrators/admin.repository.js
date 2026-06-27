"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteAdministrator = exports.updateAdministrator = exports.createAdministrator = exports.findAdministratorByEmail = exports.getAdministratorById = exports.getAllAdministrators = void 0;
const database_1 = __importDefault(require("../../config/database"));
const getAllAdministrators = async () => {
    const result = await database_1.default.query `
        SELECT
            id_admin,
            nombre_completo,
            correo,
            telefono,
            cargo,
            estado_cuenta,
            fecha_registro
        FROM Administradores
        ORDER BY id_admin DESC
    `;
    return result.recordset;
};
exports.getAllAdministrators = getAllAdministrators;
const getAdministratorById = async (id) => {
    const result = await database_1.default.query `
        SELECT
            id_admin,
            nombre_completo,
            correo,
            telefono,
            cargo,
            estado_cuenta,
            fecha_registro
        FROM Administradores
        WHERE id_admin = ${id}
    `;
    return result.recordset[0];
};
exports.getAdministratorById = getAdministratorById;
const findAdministratorByEmail = async (correo) => {
    const result = await database_1.default.query `
        SELECT
            id_admin,
            correo
        FROM Administradores
        WHERE correo = ${correo}
    `;
    return result.recordset[0];
};
exports.findAdministratorByEmail = findAdministratorByEmail;
const createAdministrator = async (administrator) => {
    const result = await database_1.default.query `
        INSERT INTO Administradores (
            nombre_completo,
            correo,
            telefono,
            password_hash,
            cargo,
            estado_cuenta
        )
        OUTPUT INSERTED.id_admin
        VALUES (
            ${administrator.nombre_completo},
            ${administrator.correo},
            ${administrator.telefono},
            ${administrator.password_hash},
            ${administrator.cargo},
            ${administrator.estado_cuenta || 'activo'}
        )
    `;
    return result.recordset[0];
};
exports.createAdministrator = createAdministrator;
const updateAdministrator = async (id, administrator) => {
    await database_1.default.query `
        UPDATE Administradores
        SET
            nombre_completo = ${administrator.nombre_completo},
            correo = ${administrator.correo},
            telefono = ${administrator.telefono},
            cargo = ${administrator.cargo},
            estado_cuenta = ${administrator.estado_cuenta}
        WHERE id_admin = ${id}
    `;
};
exports.updateAdministrator = updateAdministrator;
const deleteAdministrator = async (id) => {
    await database_1.default.query `
        DELETE FROM Administradores
        WHERE id_admin = ${id}
    `;
};
exports.deleteAdministrator = deleteAdministrator;
