import { body } from 'express-validator';

export const createProductValidation = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre es obligatorio'),

    body('descripcion')
        .notEmpty()
        .withMessage('La descripción es obligatoria'),

    body('id_categoria')
        .isInt()
        .withMessage('La categoría es obligatoria'),

    body('id_productor')
        .isInt()
        .withMessage('El productor es obligatorio'),

    body('precio_referencia')
        .optional()
        .isDecimal()
        .withMessage('Precio inválido'),

    body('unidad_medida')
        .notEmpty()
        .withMessage('La unidad de medida es obligatoria'),

    body('disponible')
        .optional()
        .isBoolean()
        .withMessage('Disponible debe ser booleano'),

    body('estado_producto')
        .notEmpty()
        .withMessage('El estado del producto es obligatorio')

];

export const updateProductValidation = [

    body('nombre')
        .optional()
        .notEmpty(),

    body('descripcion')
        .optional()
        .notEmpty(),

    body('id_categoria')
        .optional()
        .isInt(),

    body('id_productor')
        .optional()
        .isInt(),

    body('precio_referencia')
        .optional()
        .isDecimal(),

    body('unidad_medida')
        .optional()
        .notEmpty(),

    body('disponible')
        .optional()
        .isBoolean(),

    body('estado_producto')
        .optional()
        .notEmpty()

];