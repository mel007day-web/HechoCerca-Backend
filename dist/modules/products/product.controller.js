"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const product_service_1 = require("./product.service");
const getAll = async (_req, res) => {
    try {
        const products = await (0, product_service_1.getProducts)();
        return res.status(200).json({
            success: true,
            data: products
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener productos'
        });
    }
};
exports.getAll = getAll;
const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await (0, product_service_1.getProduct)(id);
        return res.status(200).json({
            success: true,
            data: product
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Producto no encontrado'
        });
    }
};
exports.getById = getById;
const create = async (req, res) => {
    try {
        const product = await (0, product_service_1.registerProduct)(req.body);
        return res.status(201).json({
            success: true,
            message: 'Producto creado correctamente',
            data: product
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear producto'
        });
    }
};
exports.create = create;
const update = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const product = await (0, product_service_1.editProduct)(id, req.body);
        return res.status(200).json({
            success: true,
            message: 'Producto actualizado correctamente',
            data: product
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar producto'
        });
    }
};
exports.update = update;
const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await (0, product_service_1.removeProduct)(id);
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
                : 'Error al eliminar producto'
        });
    }
};
exports.remove = remove;
