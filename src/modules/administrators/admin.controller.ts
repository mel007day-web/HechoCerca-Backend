import { Request, Response } from 'express';

import {
    getAdministrators,
    getAdministrator,
    registerAdministrator,
    editAdministrator,
    removeAdministrator
} from './admin.service';

export const getAll = async (
    _req: Request,
    res: Response
): Promise<Response> => {
    try {
        const administrators = await getAdministrators();

        return res.status(200).json({
            success: true,
            data: administrators
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener administradores'
        });
    }
};

export const getById = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const administrator = await getAdministrator(id);

        return res.status(200).json({
            success: true,
            data: administrator
        });

    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Administrador no encontrado'
        });
    }
};

export const create = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const administrator = await registerAdministrator(req.body);

        return res.status(201).json({
            success: true,
            message: 'Administrador creado correctamente',
            data: administrator
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear administrador'
        });
    }
};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const administrator = await editAdministrator(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Administrador actualizado correctamente',
            data: administrator
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar administrador'
        });
    }
};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const result = await removeAdministrator(id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar administrador'
        });
    }
};