"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteImage = exports.getImageById = exports.uploadImage = void 0;
const database_1 = __importDefault(require("../../config/database"));
const uploadImage = async (image) => {
    const result = await database_1.default.query `
        INSERT INTO Imagenes (
            url,
            nombre_original,
            tipo,
            tamaño
        )
        OUTPUT INSERTED.id_imagen
        VALUES (
            ${image.url},
            ${image.nombre_original},
            ${image.tipo},
            ${image.tamaño}
        )
    `;
    return result.recordset[0];
};
exports.uploadImage = uploadImage;
const getImageById = async (id) => {
    const result = await database_1.default.query `
        SELECT
            id_imagen,
            url,
            nombre_original,
            tipo,
            tamaño,
            fecha_subida
        FROM Imagenes
        WHERE id_imagen = ${id}
    `;
    return result.recordset[0];
};
exports.getImageById = getImageById;
const deleteImage = async (id) => {
    const result = await database_1.default.query `
        DELETE FROM Imagenes
        WHERE id_imagen = ${id}
    `;
    return {
        message: 'Imagen eliminada correctamente'
    };
};
exports.deleteImage = deleteImage;
