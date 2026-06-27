"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const category_service_1 = require("./category.service");
const getAll = async (_req, res) => {
    try {
        const categories = await (0, category_service_1.getCategories)();
        return res.status(200).json({
            success: true,
            data: categories
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener categorías'
        });
    }
};
exports.getAll = getAll;
const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const category = await (0, category_service_1.getCategory)(id);
        return res.status(200).json({
            success: true,
            data: category
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Categoría no encontrada'
        });
    }
};
exports.getById = getById;
const create = async (req, res) => {
    try {
        const category = await (0, category_service_1.registerCategory)(req.body);
        return res.status(201).json({
            success: true,
            message: 'Categoría creada correctamente',
            data: category
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear categoría'
        });
    }
};
exports.create = create;
const update = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const category = await (0, category_service_1.editCategory)(id, req.body);
        return res.status(200).json({
            success: true,
            message: 'Categoría actualizada correctamente',
            data: category
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar categoría'
        });
    }
};
exports.update = update;
const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await (0, category_service_1.removeCategory)(id);
        return res.status(200).json({
            success: true,
            ...result
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar categoría'
        });
    }
};
exports.remove = remove;
