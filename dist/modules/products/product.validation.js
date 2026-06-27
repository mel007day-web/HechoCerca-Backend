"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductValidation = exports.createProductValidation = void 0;
const express_validator_1 = require("express-validator");
exports.createProductValidation = [
    (0, express_validator_1.body)('nombre')
        .notEmpty()
        .withMessage('El nombre es obligatorio'),
    (0, express_validator_1.body)('descripcion')
        .notEmpty()
        .withMessage('La descripción es obligatoria'),
    (0, express_validator_1.body)('id_categoria')
        .isInt()
        .withMessage('La categoría es obligatoria'),
    (0, express_validator_1.body)('id_productor')
        .isInt()
        .withMessage('El productor es obligatorio'),
    (0, express_validator_1.body)('precio_referencia')
        .optional()
        .isDecimal()
        .withMessage('Precio inválido'),
    (0, express_validator_1.body)('unidad_medida')
        .notEmpty()
        .withMessage('La unidad de medida es obligatoria'),
    (0, express_validator_1.body)('disponible')
        .optional()
        .isBoolean()
        .withMessage('Disponible debe ser booleano'),
    (0, express_validator_1.body)('estado_producto')
        .notEmpty()
        .withMessage('El estado del producto es obligatorio')
];
exports.updateProductValidation = [
    (0, express_validator_1.body)('nombre')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('descripcion')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('id_categoria')
        .optional()
        .isInt(),
    (0, express_validator_1.body)('id_productor')
        .optional()
        .isInt(),
    (0, express_validator_1.body)('precio_referencia')
        .optional()
        .isDecimal(),
    (0, express_validator_1.body)('unidad_medida')
        .optional()
        .notEmpty(),
    (0, express_validator_1.body)('disponible')
        .optional()
        .isBoolean(),
    (0, express_validator_1.body)('estado_producto')
        .optional()
        .notEmpty()
];
