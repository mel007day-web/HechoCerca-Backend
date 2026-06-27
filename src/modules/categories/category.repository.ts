import sql from '../../config/database';

export interface CreateCategoryDTO {
    nombre: string;
    descripcion?: string;
    estado: string;
}

export interface UpdateCategoryDTO {
    nombre: string;
    descripcion?: string;
    estado: string;
}

export const getAllCategories = async () => {

    const result = await sql.query`
        SELECT
            id_categoria,
            nombre,
            descripcion,
            estado,
            fecha_creacion
        FROM Categorias
        ORDER BY id_categoria DESC
    `;

    return result.recordset;

};

export const getCategoryById = async (id: number) => {

    const result = await sql.query`
        SELECT
            id_categoria,
            nombre,
            descripcion,
            estado,
            fecha_creacion
        FROM Categorias
        WHERE id_categoria = ${id}
    `;

    return result.recordset[0];

};

export const findCategoryByName = async (nombre: string) => {

    const result = await sql.query`
        SELECT
            id_categoria,
            nombre
        FROM Categorias
        WHERE nombre = ${nombre}
    `;

    return result.recordset[0];

};

export const createCategory = async (
    category: CreateCategoryDTO
) => {

    const result = await sql.query`
        INSERT INTO Categorias (
            nombre,
            descripcion,
            estado
        )
        OUTPUT INSERTED.id_categoria
        VALUES (
            ${category.nombre},
            ${category.descripcion ?? null},
            ${category.estado}
        )
    `;

    return result.recordset[0];

};

export const updateCategory = async (
    id: number,
    category: UpdateCategoryDTO
) => {

    await sql.query`
        UPDATE Categorias
        SET
            nombre = ${category.nombre},
            descripcion = ${category.descripcion ?? null},
            estado = ${category.estado}
        WHERE id_categoria = ${id}
    `;

};

export const deleteCategory = async (id: number) => {

    await sql.query`
        DELETE FROM Categorias
        WHERE id_categoria = ${id}
    `;

};