import sql from '../../config/database';

export interface Image {
    id_imagen?: number;
    url: string;
    nombre_original: string;
    tipo: string;
    tamaño: number;
    fecha_subida?: Date;
}

export const uploadImage = async (image: Omit<Image, 'id_imagen' | 'fecha_subida'>) => {
    const result = await sql.query`
        INSERT INTO Imagenes (
            url,
            nombre_original,
            tipo,
            tamaño
        )
        OUTPUT INSERTED.id_imagen
        VALUES (
            ${image.url},
            ${image.nombre_original},
            ${image.tipo},
            ${image.tamaño}
        )
    `;

    return result.recordset[0];
};

export const getImageById = async (id: number) => {
    const result = await sql.query`
        SELECT
            id_imagen,
            url,
            nombre_original,
            tipo,
            tamaño,
            fecha_subida
        FROM Imagenes
        WHERE id_imagen = ${id}
    `;

    return result.recordset[0];
};

export const deleteImage = async (id: number) => {
    const result = await sql.query`
        DELETE FROM Imagenes
        WHERE id_imagen = ${id}
    `;

    return {
        message: 'Imagen eliminada correctamente'
    };
};