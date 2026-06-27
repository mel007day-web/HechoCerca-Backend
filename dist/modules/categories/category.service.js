"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeCategory = exports.editCategory = exports.registerCategory = exports.getCategory = exports.getCategories = void 0;
const category_repository_1 = require("./category.repository");
const getCategories = async () => {
    return await (0, category_repository_1.getAllCategories)();
};
exports.getCategories = getCategories;
const getCategory = async (id) => {
    const category = await (0, category_repository_1.getCategoryById)(id);
    if (!category) {
        throw new Error('Categoría no encontrada');
    }
    return category;
};
exports.getCategory = getCategory;
const registerCategory = async (data) => {
    const exists = await (0, category_repository_1.findCategoryByName)(data.nombre);
    if (exists) {
        throw new Error('La categoría ya existe');
    }
    const category = await (0, category_repository_1.createCategory)(data);
    return category;
};
exports.registerCategory = registerCategory;
const editCategory = async (id, data) => {
    const category = await (0, category_repository_1.getCategoryById)(id);
    if (!category) {
        throw new Error('Categoría no encontrada');
    }
    const exists = await (0, category_repository_1.findCategoryByName)(data.nombre);
    if (exists &&
        exists.id_categoria !== id) {
        throw new Error('La categoría ya existe');
    }
    await (0, category_repository_1.updateCategory)(id, data);
    return await (0, category_repository_1.getCategoryById)(id);
};
exports.editCategory = editCategory;
const removeCategory = async (id) => {
    const category = await (0, category_repository_1.getCategoryById)(id);
    if (!category) {
        throw new Error('Categoría no encontrada');
    }
    await (0, category_repository_1.deleteCategory)(id);
    return {
        message: 'Categoría eliminada correctamente'
    };
};
exports.removeCategory = removeCategory;
