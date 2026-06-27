"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeProduct = exports.editProduct = exports.registerProduct = exports.getProduct = exports.getProducts = void 0;
const product_repository_1 = require("./product.repository");
const getProducts = async () => {
    return await (0, product_repository_1.getAllProducts)();
};
exports.getProducts = getProducts;
const getProduct = async (id) => {
    const product = await (0, product_repository_1.getProductById)(id);
    if (!product) {
        throw new Error('Producto no encontrado');
    }
    return product;
};
exports.getProduct = getProduct;
const registerProduct = async (data) => {
    const exists = await (0, product_repository_1.findProductByName)(data.nombre);
    if (exists) {
        throw new Error('El producto ya existe');
    }
    const product = await (0, product_repository_1.createProduct)(data);
    return product;
};
exports.registerProduct = registerProduct;
const editProduct = async (id, data) => {
    const product = await (0, product_repository_1.getProductById)(id);
    if (!product) {
        throw new Error('Producto no encontrado');
    }
    const exists = await (0, product_repository_1.findProductByName)(data.nombre);
    if (exists &&
        exists.id_producto !== id) {
        throw new Error('El producto ya existe');
    }
    await (0, product_repository_1.updateProduct)(id, data);
    return await (0, product_repository_1.getProductById)(id);
};
exports.editProduct = editProduct;
const removeProduct = async (id) => {
    const product = await (0, product_repository_1.getProductById)(id);
    if (!product) {
        throw new Error('Producto no encontrado');
    }
    await (0, product_repository_1.deleteProduct)(id);
    return {
        message: 'Producto eliminado correctamente'
    };
};
exports.removeProduct = removeProduct;
