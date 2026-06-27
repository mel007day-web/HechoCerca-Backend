"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.createCategory = exports.findCategoryByName = exports.getCategoryById = exports.getAllCategories = void 0;
const database_1 = __importDefault(require("../../config/database"));
const getAllCategories = async () => {
    const result = await database_1.default.query `
        SELECT
            id_categoria,
            nombre,
            descripcion,
            estado,
            fecha_creacion
        FROM Categorias
        ORDER BY id_categoria DESC
    `;
    return result.recordset;
};
exports.getAllCategories = getAllCategories;
const getCategoryById = async (id) => {
    const result = await database_1.default.query `
        SELECT
            id_categoria,
            nombre,
            descripcion,
            estado,
            fecha_creacion
        FROM Categorias
        WHERE id_categoria = ${id}
    `;
    return result.recordset[0];
};
exports.getCategoryById = getCategoryById;
const findCategoryByName = async (nombre) => {
    const result = await database_1.default.query `
        SELECT
            id_categoria,
            nombre
        FROM Categorias
        WHERE nombre = ${nombre}
    `;
    return result.recordset[0];
};
exports.findCategoryByName = findCategoryByName;
const createCategory = async (category) => {
    const result = await database_1.default.query `
        INSERT INTO Categorias (
            nombre,
            descripcion,
            estado
        )
        OUTPUT INSERTED.id_categoria
        VALUES (
            ${category.nombre},
            ${category.descripcion ?? null},
            ${category.estado}
        )
    `;
    return result.recordset[0];
};
exports.createCategory = createCategory;
const updateCategory = async (id, category) => {
    await database_1.default.query `
        UPDATE Categorias
        SET
            nombre = ${category.nombre},
            descripcion = ${category.descripcion ?? null},
            estado = ${category.estado}
        WHERE id_categoria = ${id}
    `;
};
exports.updateCategory = updateCategory;
const deleteCategory = async (id) => {
    await database_1.default.query `
        DELETE FROM Categorias
        WHERE id_categoria = ${id}
    `;
};
exports.deleteCategory = deleteCategory;
