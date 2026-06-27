import { body } from 'express-validator';

export const createProducerValidation = [

    body('nombre_completo')
        .notEmpty()
        .withMessage('El nombre completo es obligatorio'),

    body('nombre_finca')
        .notEmpty()
        .withMessage('El nombre de la finca es obligatorio'),

    body('correo')
        .isEmail()
        .withMessage('Correo inválido'),

    body('telefono')
        .notEmpty()
        .withMessage('El teléfono es obligatorio'),

    body('password')
        .notEmpty()
        .withMessage('La contraseña es obligatoria'),

    body('id_ubicacion')
        .isInt()
        .withMessage('La ubicación es obligatoria')

];

export const updateProducerValidation = [

    body('nombre_completo')
        .optional()
        .notEmpty(),

    body('nombre_finca')
        .optional()
        .notEmpty(),

    body('correo')
        .optional()
        .isEmail(),

    body('telefono')
        .optional()
        .notEmpty(),

    body('id_ubicacion')
        .optional()
        .isInt()

];