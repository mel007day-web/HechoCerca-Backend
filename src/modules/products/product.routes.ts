import { Router } from 'express';

import {
    getAll,
    getById,
    create,
    update,
    remove
} from './product.controller';

import {
    createProductValidation,
    updateProductValidation
} from './product.validation';

const router = Router();

router.get('/', getAll);

router.get('/:id', getById);

router.post(
    '/',
    createProductValidation,
    create
);

router.put(
    '/:id',
    updateProductValidation,
    update
);

router.delete('/:id', remove);

export default router;