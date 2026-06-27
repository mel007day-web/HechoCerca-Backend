"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const admin_service_1 = require("./admin.service");
const getAll = async (_req, res) => {
    try {
        const administrators = await (0, admin_service_1.getAdministrators)();
        return res.status(200).json({
            success: true,
            data: administrators
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener administradores'
        });
    }
};
exports.getAll = getAll;
const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const administrator = await (0, admin_service_1.getAdministrator)(id);
        return res.status(200).json({
            success: true,
            data: administrator
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Administrador no encontrado'
        });
    }
};
exports.getById = getById;
const create = async (req, res) => {
    try {
        const administrator = await (0, admin_service_1.registerAdministrator)(req.body);
        return res.status(201).json({
            success: true,
            message: 'Administrador creado correctamente',
            data: administrator
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear administrador'
        });
    }
};
exports.create = create;
const update = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const administrator = await (0, admin_service_1.editAdministrator)(id, req.body);
        return res.status(200).json({
            success: true,
            message: 'Administrador actualizado correctamente',
            data: administrator
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar administrador'
        });
    }
};
exports.update = update;
const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await (0, admin_service_1.removeAdministrator)(id);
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
                : 'Error al eliminar administrador'
        });
    }
};
exports.remove = remove;
