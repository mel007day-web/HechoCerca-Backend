import sql from '../../config/database';

export const findUserByEmail = async (email: string) => {

    // Buscar en Productores
    const productorResult = await sql.query`
        SELECT
            id_productor AS id_usuario,
            nombre_completo AS nombre_usuario,
            correo,
            password_hash,
            'PRODUCTOR' AS rol
        FROM Productores
        WHERE correo = ${email}
    `;

    if (productorResult.recordset.length > 0) {
        return productorResult.recordset[0];
    }

    // Buscar en Administradores
    const adminResult = await sql.query`
        SELECT
            id_admin AS id_usuario,
            nombre_completo AS nombre_usuario,
            correo,
            password_hash,
            'ADMINISTRADOR' AS rol
        FROM Administradores
        WHERE correo = ${email}
    `;

    if (adminResult.recordset.length > 0) {
        return adminResult.recordset[0];
    }

    return null;
};
