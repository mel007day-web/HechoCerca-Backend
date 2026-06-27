"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const environment_1 = require("../../config/environment");
const auth_repository_1 = require("./auth.repository");
const loginUser = async (email, password) => {
    const user = await (0, auth_repository_1.findUserByEmail)(email);
    if (!user) {
        throw new Error('Usuario no encontrado');
    }
    const isPasswordValid = await bcrypt_1.default.compare(password, user.password_hash);
    if (!isPasswordValid) {
        throw new Error('Contraseña incorrecta');
    }
    const token = jsonwebtoken_1.default.sign({
        id: user.id_usuario,
        correo: user.correo,
        rol: user.rol
    }, environment_1.env.JWT_SECRET, {
        expiresIn: environment_1.env.JWT_EXPIRES
    });
    return {
        usuario: {
            id: user.id_usuario,
            nombre: user.nombre_usuario,
            correo: user.correo,
            rol: user.rol
        },
        token
    };
};
exports.loginUser = loginUser;
