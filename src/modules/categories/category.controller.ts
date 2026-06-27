import { Request, Response } from 'express';

import {
    getCategories,
    getCategory,
    registerCategory,
    editCategory,
    removeCategory
} from './category.service';

export const getAll = async (
    _req: Request,
    res: Response
): Promise<Response> => {

    try {

        const categories = await getCategories();

        return res.status(200).json({
            success: true,
            data: categories
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener categorías'
        });

    }

};

export const getById = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const category = await getCategory(id);

        return res.status(200).json({
            success: true,
            data: category
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Categoría no encontrada'
        });

    }

};

export const create = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const category = await registerCategory(req.body);

        return res.status(201).json({
            success: true,
            message: 'Categoría creada correctamente',
            data: category
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear categoría'
        });

    }

};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const category = await editCategory(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Categoría actualizada correctamente',
            data: category
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar categoría'
        });

    }

};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const result = await removeCategory(id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar categoría'
        });

    }

};