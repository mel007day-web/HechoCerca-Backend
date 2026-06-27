import sql from '../../config/database';

export interface CreateProducerDTO {
    nombre_completo: string;
    nombre_finca: string;
    correo: string;
    telefono: string;
    password_hash: string;
    direccion?: string;
    descripcion?: string;
    foto_perfil_url?: string;
    id_ubicacion: number;
}

export interface UpdateProducerDTO {
    nombre_completo: string;
    nombre_finca: string;
    correo: string;
    telefono: string;
    direccion?: string;
    descripcion?: string;
    foto_perfil_url?: string;
    id_ubicacion: number;
    password_hash?: string;
}

export const getAllProducers = async () => {

    const result = await sql.query`
        SELECT
            id_productor,
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            direccion,
            descripcion,
            foto_perfil_url,
            estado_cuenta,
            fecha_registro,
            id_ubicacion
        FROM Productores
        ORDER BY id_productor DESC
    `;

    return result.recordset;

};

export const getProducerById = async (id: number) => {

    const result = await sql.query`
        SELECT
            id_productor,
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            direccion,
            descripcion,
            foto_perfil_url,
            estado_cuenta,
            fecha_registro,
            id_ubicacion
        FROM Productores
        WHERE id_productor = ${id}
    `;

    return result.recordset[0];

};

export const findProducerByEmail = async (correo: string) => {

    const result = await sql.query`
        SELECT
            id_productor,
            correo
        FROM Productores
        WHERE correo = ${correo}
    `;

    return result.recordset[0];

};

export const createProducer = async (
    producer: CreateProducerDTO
) => {

    const result = await sql.query`
        INSERT INTO Productores (
            nombre_completo,
            nombre_finca,
            correo,
            telefono,
            password_hash,
            direccion,
            descripcion,
            foto_perfil_url,
            id_ubicacion
        )
        OUTPUT INSERTED.id_productor
        VALUES (
            ${producer.nombre_completo},
            ${producer.nombre_finca},
            ${producer.correo},
            ${producer.telefono},
            ${producer.password_hash},
            ${producer.direccion ?? null},
            ${producer.descripcion ?? null},
            ${producer.foto_perfil_url ?? null},
            ${producer.id_ubicacion}
        )
    `;

    return result.recordset[0];

};

export const updateProducer = async (
    id: number,
    producer: UpdateProducerDTO
) => {

    await sql.query`
        UPDATE Productores
        SET
            nombre_completo = ${producer.nombre_completo},
            nombre_finca = ${producer.nombre_finca},
            correo = ${producer.correo},
            telefono = ${producer.telefono},
            direccion = ${producer.direccion ?? null},
            descripcion = ${producer.descripcion ?? null},
            foto_perfil_url = ${producer.foto_perfil_url ?? null},
            id_ubicacion = ${producer.id_ubicacion}
        WHERE id_productor = ${id}
    `;

};

export const deleteProducer = async (id: number) => {

    await sql.query`
        DELETE FROM Productores
        WHERE id_productor = ${id}
    `;

};