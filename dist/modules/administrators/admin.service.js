"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeAdministrator = exports.editAdministrator = exports.registerAdministrator = exports.getAdministrator = exports.getAdministrators = void 0;
const admin_repository_1 = require("./admin.repository");
const getAdministrators = async () => {
    return await (0, admin_repository_1.getAllAdministrators)();
};
exports.getAdministrators = getAdministrators;
const getAdministrator = async (id) => {
    const administrator = await (0, admin_repository_1.getAdministratorById)(id);
    if (!administrator) {
        throw new Error('Administrador no encontrado');
    }
    return administrator;
};
exports.getAdministrator = getAdministrator;
const registerAdministrator = async (data) => {
    const exists = await (0, admin_repository_1.findAdministratorByEmail)(data.correo);
    if (exists) {
        throw new Error('El correo ya está registrado');
    }
    const administrator = await (0, admin_repository_1.createAdministrator)({
        nombre_completo: data.nombre_completo,
        correo: data.correo,
        telefono: data.telefono,
        password_hash: data.password,
        cargo: data.cargo,
        estado_cuenta: data.estado_cuenta || 'activo'
    });
    return administrator;
};
exports.registerAdministrator = registerAdministrator;
const editAdministrator = async (id, data) => {
    const administrator = await (0, admin_repository_1.getAdministratorById)(id);
    if (!administrator) {
        throw new Error('Administrador no encontrado');
    }
    const email = await (0, admin_repository_1.findAdministratorByEmail)(data.correo);
    if (email && email.id_admin !== id) {
        throw new Error('El correo ya está registrado');
    }
    await (0, admin_repository_1.updateAdministrator)(id, data);
    return await (0, admin_repository_1.getAdministratorById)(id);
};
exports.editAdministrator = editAdministrator;
const removeAdministrator = async (id) => {
    const administrator = await (0, admin_repository_1.getAdministratorById)(id);
    if (!administrator) {
        throw new Error('Administrador no encontrado');
    }
    await (0, admin_repository_1.deleteAdministrator)(id);
    return {
        message: 'Administrador eliminado correctamente'
    };
};
exports.removeAdministrator = removeAdministrator;
