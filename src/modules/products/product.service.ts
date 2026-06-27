import {
    getAllProducts,
    getProductById,
    findProductByName,
    createProduct,
    updateProduct,
    deleteProduct,
    CreateProductDTO,
    UpdateProductDTO
} from './product.repository';

export const getProducts = async () => {

    return await getAllProducts();

};

export const getProduct = async (id: number) => {

    const product = await getProductById(id);

    if (!product) {
        throw new Error('Producto no encontrado');
    }

    return product;

};

export const registerProduct = async (
    data: CreateProductDTO
) => {

    const exists = await findProductByName(data.nombre);

    if (exists) {
        throw new Error('El producto ya existe');
    }

    const product = await createProduct(data);

    return product;

};

export const editProduct = async (
    id: number,
    data: UpdateProductDTO
) => {

    const product = await getProductById(id);

    if (!product) {
        throw new Error('Producto no encontrado');
    }

    const exists = await findProductByName(data.nombre);

    if (
        exists &&
        exists.id_producto !== id
    ) {
        throw new Error('El producto ya existe');
    }

    await updateProduct(id, data);

    return await getProductById(id);

};

export const removeProduct = async (id: number) => {

    const product = await getProductById(id);

    if (!product) {
        throw new Error('Producto no encontrado');
    }

    await deleteProduct(id);

    return {
        message: 'Producto eliminado correctamente'
    };

};