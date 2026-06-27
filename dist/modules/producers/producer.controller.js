"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.update = exports.create = exports.getById = exports.getAll = void 0;
const producer_service_1 = require("./producer.service");
const getAll = async (req, res) => {
    try {
        const producers = await (0, producer_service_1.getProducers)();
        return res.status(200).json({
            success: true,
            data: producers
        });
    }
    catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener productores'
        });
    }
};
exports.getAll = getAll;
const getById = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const producer = await (0, producer_service_1.getProducer)(id);
        return res.status(200).json({
            success: true,
            data: producer
        });
    }
    catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Productor no encontrado'
        });
    }
};
exports.getById = getById;
const create = async (req, res) => {
    try {
        const producer = await (0, producer_service_1.registerProducer)(req.body);
        return res.status(201).json({
            success: true,
            message: 'Productor creado correctamente',
            data: producer
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear productor'
        });
    }
};
exports.create = create;
const update = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const producer = await (0, producer_service_1.editProducer)(id, req.body);
        return res.status(200).json({
            success: true,
            message: 'Productor actualizado correctamente',
            data: producer
        });
    }
    catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar productor'
        });
    }
};
exports.update = update;
const remove = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const result = await (0, producer_service_1.removeProducer)(id);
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
                : 'Error al eliminar productor'
        });
    }
};
exports.remove = remove;
