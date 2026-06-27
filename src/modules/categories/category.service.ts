import {
    getAllCategories,
    getCategoryById,
    findCategoryByName,
    createCategory,
    updateCategory,
    deleteCategory,
    CreateCategoryDTO,
    UpdateCategoryDTO
} from './category.repository';

export const getCategories = async () => {

    return await getAllCategories();

};

export const getCategory = async (id: number) => {

    const category = await getCategoryById(id);

    if (!category) {
        throw new Error('Categoría no encontrada');
    }

    return category;

};

export const registerCategory = async (
    data: CreateCategoryDTO
) => {

    const exists = await findCategoryByName(data.nombre);

    if (exists) {
        throw new Error('La categoría ya existe');
    }

    const category = await createCategory(data);

    return category;

};

export const editCategory = async (
    id: number,
    data: UpdateCategoryDTO
) => {

    const category = await getCategoryById(id);

    if (!category) {
        throw new Error('Categoría no encontrada');
    }

    const exists = await findCategoryByName(data.nombre);

    if (
        exists &&
        exists.id_categoria !== id
    ) {
        throw new Error('La categoría ya existe');
    }

    await updateCategory(id, data);

    return await getCategoryById(id);

};

export const removeCategory = async (id: number) => {

    const category = await getCategoryById(id);

    if (!category) {
        throw new Error('Categoría no encontrada');
    }

    await deleteCategory(id);

    return {
        message: 'Categoría eliminada correctamente'
    };

};