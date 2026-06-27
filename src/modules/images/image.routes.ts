import { Router } from 'express';

import { upload, remove, getById } from './image.controller';
import { uploadSingle } from '../../middlewares/upload.middleware';
import { authenticate, authorize } from '../../middlewares/auth.middleware';

const router = Router();

router.post(
    '/upload',
    authenticate,
    authorize('admin', 'productor'),
    uploadSingle('imagen'),
    upload
);

router.get('/:id', getById);

router.delete(
    '/:id',
    authenticate,
    authorize('admin'),
    remove
);

export default router;