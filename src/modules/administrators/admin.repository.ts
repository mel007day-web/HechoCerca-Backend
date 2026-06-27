import sql from '../../config/database';

export interface CreateAdministratorDTO {
    nombre_completo: string;
    correo: string;
    telefono: string;
    password_hash: string;
    cargo: string;
    estado_cuenta?: string;
}

export interface UpdateAdministratorDTO {
    nombre_completo: string;
    correo: string;
    telefono: string;
    cargo: string;
    estado_cuenta: string;
}

export const getAllAdministrators = async () => {
    const result = await sql.query`
        SELECT
            id_admin,
            nombre_completo,
            correo,
            telefono,
            cargo,
            estado_cuenta,
            fecha_registro
        FROM Administradores
        ORDER BY id_admin DESC
    `;

    return result.recordset;
};

export const getAdministratorById = async (id: number) => {
    const result = await sql.query`
        SELECT
            id_admin,
            nombre_completo,
            correo,
            telefono,
            cargo,
            estado_cuenta,
            fecha_registro
        FROM Administradores
        WHERE id_admin = ${id}
    `;

    return result.recordset[0];
};

export const findAdministratorByEmail = async (correo: string) => {
    const result = await sql.query`
        SELECT
            id_admin,
            correo
        FROM Administradores
        WHERE correo = ${correo}
    `;

    return result.recordset[0];
};

export const createAdministrator = async (
    administrator: CreateAdministratorDTO
) => {
    const result = await sql.query`
        INSERT INTO Administradores (
            nombre_completo,
            correo,
            telefono,
            password_hash,
            cargo,
            estado_cuenta
        )
        OUTPUT INSERTED.id_admin
        VALUES (
            ${administrator.nombre_completo},
            ${administrator.correo},
            ${administrator.telefono},
            ${administrator.password_hash},
            ${administrator.cargo},
            ${administrator.estado_cuenta || 'activo'}
        )
    `;

    return result.recordset[0];
};

export const updateAdministrator = async (
    id: number,
    administrator: UpdateAdministratorDTO
) => {
    await sql.query`
        UPDATE Administradores
        SET
            nombre_completo = ${administrator.nombre_completo},
            correo = ${administrator.correo},
            telefono = ${administrator.telefono},
            cargo = ${administrator.cargo},
            estado_cuenta = ${administrator.estado_cuenta}
        WHERE id_admin = ${id}
    `;
};

export const deleteAdministrator = async (id: number) => {
    await sql.query`
        DELETE FROM Administradores
        WHERE id_admin = ${id}
    `;
};