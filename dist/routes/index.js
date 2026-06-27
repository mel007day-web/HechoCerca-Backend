"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_routes_1 = __importDefault(require("../modules/auth/auth.routes"));
const producer_routes_1 = __importDefault(require("../modules/producers/producer.routes"));
const category_routes_1 = __importDefault(require("../modules/categories/category.routes"));
const product_routes_1 = __importDefault(require("../modules/products/product.routes"));
const image_routes_1 = __importDefault(require("../modules/images/image.routes"));
const router = (0, express_1.Router)();
router.get('/', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'API Hecho Cerca funcionando'
    });
});
// Auth
router.use('/api/auth', auth_routes_1.default);
// Producers
router.use('/api/producers', producer_routes_1.default);
// Categories
router.use('/api/categories', category_routes_1.default);
// Products
router.use('/api/products', product_routes_1.default);
// Images
router.use('/api/images', image_routes_1.default);
exports.default = router;
