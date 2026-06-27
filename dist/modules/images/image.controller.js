"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getById = exports.remove = exports.upload = void 0;
const image_service_1 = require("./image.service");
const upload = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No se proporcionó ninguna imagen'
            });
        }
        const image = await (0, image_service_1.uploadImage)({
            url: req.file.filename,
            nombre_original: req.file.originalname,
            tipo: req.file.mimetype,
            tamaño: req.file.size
        });
        return res.status(201).json({
            success: true,
            message: 'Imagen subida correctamente',
            data: image
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al subir imagen'
        });
    }
};
exports.upload = upload;
const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await (0, image_service_1.deleteImage)(id);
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
                : 'Error al eliminar imagen'
        });
    }
};
exports.remove = remove;
const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const image = await (0, image_service_1.getImageById)(id);
        return res.status(200).json({
            success: true,
            data: image
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Imagen no encontrada'
        });
    }
};
exports.getById = getById;
