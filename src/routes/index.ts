import { Router } from 'express';

import authRoutes from '../modules/auth/auth.routes';
import adminRoutes from '../modules/administrators/admin.routes';
import producerRoutes from '../modules/producers/producer.routes';
import categoryRoutes from '../modules/categories/category.routes';
import productRoutes from '../modules/products/product.routes';
import imageRoutes from '../modules/images/image.routes';

const router = Router();

router.get('/', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'API Hecho Cerca funcionando'
    });
});

// Auth
router.use('/api/auth', authRoutes);

// Administrators
router.use('/api/administrators', adminRoutes);

// Producers
router.use('/api/producers', producerRoutes);

// Categories
router.use('/api/categories', categoryRoutes);

// Products
router.use('/api/products', productRoutes);

// Images
router.use('/api/images', imageRoutes);

export default router;
