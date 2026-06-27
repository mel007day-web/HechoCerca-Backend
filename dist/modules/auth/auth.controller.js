"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = void 0;
const auth_service_1 = require("./auth.service");
const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const result = await (0, auth_service_1.loginUser)(email, password);
        return res.status(200).json({
            success: true,
            message: 'Inicio de sesión exitoso',
            data: result
        });
    }
    catch (error) {
        return res.status(401).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al iniciar sesión'
        });
    }
};
exports.login = login;
