"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeProducer = exports.editProducer = exports.registerProducer = exports.getProducer = exports.getProducers = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const producer_repository_1 = require("./producer.repository");
const getProducers = async () => {
    return await (0, producer_repository_1.getAllProducers)();
};
exports.getProducers = getProducers;
const getProducer = async (id) => {
    const producer = await (0, producer_repository_1.getProducerById)(id);
    if (!producer) {
        throw new Error('Productor no encontrado');
    }
    return producer;
};
exports.getProducer = getProducer;
const registerProducer = async (data) => {
    const exists = await (0, producer_repository_1.findProducerByEmail)(data.correo);
    if (exists) {
        throw new Error('El correo ya está registrado');
    }
    const password_hash = await bcrypt_1.default.hash(data.password, 10);
    const producer = await (0, producer_repository_1.createProducer)({
        nombre_completo: data.nombre_completo,
        nombre_finca: data.nombre_finca,
        correo: data.correo,
        telefono: data.telefono,
        password_hash,
        direccion: data.direccion,
        descripcion: data.descripcion,
        foto_perfil_url: data.foto_perfil_url,
        id_ubicacion: data.id_ubicacion
    });
    return producer;
};
exports.registerProducer = registerProducer;
const editProducer = async (id, data) => {
    const producer = await (0, producer_repository_1.getProducerById)(id);
    if (!producer) {
        throw new Error('Productor no encontrado');
    }
    const email = await (0, producer_repository_1.findProducerByEmail)(data.correo);
    if (email && email.id_productor !== id) {
        throw new Error('El correo ya está registrado');
    }
    const updateData = { ...data };
    if (data.password) {
        updateData.password_hash = await bcrypt_1.default.hash(data.password, 10);
        delete updateData.password;
    }
    await (0, producer_repository_1.updateProducer)(id, updateData);
    return await (0, producer_repository_1.getProducerById)(id);
};
exports.editProducer = editProducer;
const removeProducer = async (id) => {
    const producer = await (0, producer_repository_1.getProducerById)(id);
    if (!producer) {
        throw new Error('Productor no encontrado');
    }
    await (0, producer_repository_1.deleteProducer)(id);
    return {
        message: 'Productor eliminado correctamente'
    };
};
exports.removeProducer = removeProducer;
