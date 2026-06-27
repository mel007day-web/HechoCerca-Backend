import sql from '../../config/database';

export interface CreateProductDTO {
    nombre: string;
    descripcion: string;
    id_categoria: number;
    id_productor: number;
    precio_referencia?: number;
    unidad_medida: string;
    disponible?: boolean;
    estado_producto: string;
}

export interface UpdateProductDTO {
    nombre: string;
    descripcion: string;
    id_categoria: number;
    id_productor: number;
    precio_referencia?: number;
    unidad_medida: string;
    disponible?: boolean;
    estado_producto: string;
}

export const getAllProducts = async () => {

    const result = await sql.query`
        SELECT *
        FROM Productos
        ORDER BY id_producto DESC
    `;

    return result.recordset;

};

export const getProductById = async (id: number) => {

    const result = await sql.query`
        SELECT *
        FROM Productos
        WHERE id_producto = ${id}
    `;

    return result.recordset[0];

};

export const findProductByName = async (nombre: string) => {

    const result = await sql.query`
        SELECT id_producto
        FROM Productos
        WHERE nombre = ${nombre}
    `;

    return result.recordset[0];

};

export const createProduct = async (
    product: CreateProductDTO
) => {

    const result = await sql.query`
        INSERT INTO Productos(

            nombre,
            descripcion,
            id_categoria,
            id_productor,
            precio_referencia,
            unidad_medida,
            disponible,
            estado_producto

        )

        OUTPUT INSERTED.id_producto

        VALUES(

            ${product.nombre},
            ${product.descripcion},
            ${product.id_categoria},
            ${product.id_productor},
            ${product.precio_referencia ?? null},
            ${product.unidad_medida},
            ${product.disponible ?? true},
            ${product.estado_producto}

        )
    `;

    return result.recordset[0];

};

export const updateProduct = async (
    id: number,
    product: UpdateProductDTO
) => {

    await sql.query`

        UPDATE Productos

        SET

            nombre=${product.nombre},
            descripcion=${product.descripcion},
            id_categoria=${product.id_categoria},
            id_productor=${product.id_productor},
            precio_referencia=${product.precio_referencia ?? null},
            unidad_medida=${product.unidad_medida},
            disponible=${product.disponible ?? true},
            estado_producto=${product.estado_producto}

        WHERE id_producto=${id}

    `;

};

export const deleteProduct = async (id:number)=>{

    await sql.query`
        DELETE FROM Productos
        WHERE id_producto=${id}
    `;

};
