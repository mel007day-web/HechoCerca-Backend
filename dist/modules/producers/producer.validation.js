"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProducerValidation = exports.createProducerValidation = void 0;
const express_validator_1 = require("express-validator");
exports.createProducerValidation = [
    (0, express_validator_1.body)('nombre_completo')
        .notEmpty()
        .withMessage('El nombre completo es obligatorio'),
    (0, express_validator_1.body)('nombre_finca')
        .notEmpty()
        .withMessage('El nombre de la finca es obligatorio'),
    (0, express_validator_1.body)('correo')
        .isEmail()
        .withMessage('Correo inválido'),
    (0, express_validator_1.body)('telefono')
        .notEmpty()
        .withMessage('El teléfono es obligatorio'),
    (0, express_validator_1.body)('password')
        .notEmpty()
        .withMessage('La contraseña es obligatoria'),
    (0, express_validator_1.body)('id_ubicacion')
        .isInt()
        .withMessage('La ubicación es obligatoria')
];
exports.updateProducerValidation = [
    (0, express_validator_1.body)('nombre_completo')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('nombre_finca')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('correo')
        .optional()
        .isEmail(),
    (0, express_validator_1.body)('telefono')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('id_ubicacion')
        .optional()
        .isInt()
];
