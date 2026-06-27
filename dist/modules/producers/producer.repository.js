"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProducer = exports.updateProducer = exports.createProducer = exports.findProducerByEmail = exports.getProducerById = exports.getAllProducers = void 0;
const database_1 = __importDefault(require("../../config/database"));
const getAllProducers = async () => {
    const result = await database_1.default.query `
        SELECT
            id_productor,
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            direccion,
            descripcion,
            foto_perfil_url,
            estado_cuenta,
            fecha_registro,
            id_ubicacion
        FROM Productores
        ORDER BY id_productor DESC
    `;
    return result.recordset;
};
exports.getAllProducers = getAllProducers;
const getProducerById = async (id) => {
    const result = await database_1.default.query `
        SELECT
            id_productor,
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            direccion,
            descripcion,
            foto_perfil_url,
            estado_cuenta,
            fecha_registro,
            id_ubicacion
        FROM Productores
        WHERE id_productor = ${id}
    `;
    return result.recordset[0];
};
exports.getProducerById = getProducerById;
const findProducerByEmail = async (correo) => {
    const result = await database_1.default.query `
        SELECT
            id_productor,
            correo
        FROM Productores
        WHERE correo = ${correo}
    `;
    return result.recordset[0];
};
exports.findProducerByEmail = findProducerByEmail;
const createProducer = async (producer) => {
    const result = await database_1.default.query `
        INSERT INTO Productores (
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            password_hash,
            direccion,
            descripcion,
            foto_perfil_url,
            id_ubicacion
        )
        OUTPUT INSERTED.id_productor
        VALUES (
            ${producer.nombre_completo},
            ${producer.nombre_finca},
            ${producer.correo},
            ${producer.telefono},
            ${producer.password_hash},
            ${producer.direccion ?? null},
            ${producer.descripcion ?? null},
            ${producer.foto_perfil_url ?? null},
            ${producer.id_ubicacion}
        )
    `;
    return result.recordset[0];
};
exports.createProducer = createProducer;
const updateProducer = async (id, producer) => {
    await database_1.default.query `
        UPDATE Productores
        SET
            nombre_completo = ${producer.nombre_completo},
            nombre_finca = ${producer.nombre_finca},
            correo = ${producer.correo},
            telefono = ${producer.telefono},
            direccion = ${producer.direccion ?? null},
            descripcion = ${producer.descripcion ?? null},
            foto_perfil_url = ${producer.foto_perfil_url ?? null},
            id_ubicacion = ${producer.id_ubicacion}
        WHERE id_productor = ${id}
    `;
};
exports.updateProducer = updateProducer;
const deleteProducer = async (id) => {
    await database_1.default.query `
        DELETE FROM Productores
        WHERE id_productor = ${id}
    `;
};
exports.deleteProducer = deleteProducer;
