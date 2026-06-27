import { Request, Response } from 'express';

import {
    getProducers,
    getProducer,
    registerProducer,
    editProducer,
    removeProducer
} from './producer.service';

export const getAll = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const producers = await getProducers();

        return res.status(200).json({
            success: true,
            data: producers
        });

    } catch (error) {

        return res.status(500).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al obtener productores'
        });

    }

};

export const getById = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const producer = await getProducer(id);

        return res.status(200).json({
            success: true,
            data: producer
        });

    } catch (error) {

        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Productor no encontrado'
        });

    }

};

export const create = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const producer = await registerProducer(req.body);

        return res.status(201).json({
            success: true,
            message: 'Productor creado correctamente',
            data: producer
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al crear productor'
        });

    }

};

export const update = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const producer = await editProducer(
            id,
            req.body
        );

        return res.status(200).json({
            success: true,
            message: 'Productor actualizado correctamente',
            data: producer
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al actualizar productor'
        });

    }

};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {

    try {

        const id = Number(req.params.id);

        const result = await removeProducer(id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {

        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar productor'
        });

    }

};