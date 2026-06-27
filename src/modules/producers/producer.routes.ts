import { Router } from 'express';

import {
    getAll,
    getById,
    create,
    update,
    remove
} from './producer.controller';

import {
    createProducerValidation,
    updateProducerValidation
} from './producer.validation';

const router = Router();

router.get('/', getAll);

router.get('/:id', getById);

router.post(
    '/',
    createProducerValidation,
    create
);

router.put(
    '/:id',
    updateProducerValidation,
    update
);

router.delete('/:id', remove);

export default router;