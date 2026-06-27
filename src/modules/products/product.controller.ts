import { Request, Response } from 'express';

import {
    getProducts,
    getProduct,
    registerProduct,
    editProduct,
    removeProduct
} from './product.service';

export const getAll = async (
    _req: Request,
    res: Response
): Promise<Response> => {

    try {

        const products = await getProducts();

        return res.status(200).json({
            success: true,
            data: products
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener productos'
        });

    }

};

export const getById = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const product = await getProduct(id);

        return res.status(200).json({
            success: true,
            data: product
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Producto no encontrado'
        });

    }

};

export const create = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const product = await registerProduct(req.body);

        return res.status(201).json({
            success: true,
            message: 'Producto creado correctamente',
            data: product
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear producto'
        });

    }

};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const product = await editProduct(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Producto actualizado correctamente',
            data: product
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar producto'
        });

    }

};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const result = await removeProduct(id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar producto'
        });

    }

};