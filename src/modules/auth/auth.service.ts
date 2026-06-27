import bcrypt from 'bcrypt';
import jwt, { SignOptions } from 'jsonwebtoken';

import { env } from '../../config/environment';
import { findUserByEmail } from './auth.repository';

export const loginUser = async (
    email: string,
    password: string
) => {

    const user = await findUserByEmail(email);

    if (!user) {
        throw new Error('Usuario no encontrado');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password_hash);

    if (!isPasswordValid) {
        throw new Error('Contraseña incorrecta');
    }

    const token = jwt.sign(
        {
            id: user.id_usuario,
            correo: user.correo,
            rol: user.rol
        },
        env.JWT_SECRET,
        {
            expiresIn: env.JWT_EXPIRES as any
        }
    );

    return {
        usuario: {
            id: user.id_usuario,
            nombre: user.nombre_usuario,
            correo: user.correo,
            rol: user.rol
        },
        token
    };

};
