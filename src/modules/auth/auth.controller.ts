import { Request, Response } from 'express';
import { loginUser } from './auth.service';

export const login = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const { email, password } = req.body;

        const result = await loginUser(
            email,
            password
        );

        return res.status(200).json({
            success: true,
            message: 'Inicio de sesión exitoso',
            data: result
        });

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al iniciar sesión'
        });

    }

};