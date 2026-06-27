import { Request, Response } from 'express';
import { uploadImage, deleteImage, getImageById } from './image.service';

export const upload = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'No se proporcionó ninguna imagen'
            });
        }

        const image = await uploadImage({
            url: req.file.filename,
            nombre_original: req.file.originalname,
            tipo: req.file.mimetype,
            tamaño: req.file.size
        });

        return res.status(201).json({
            success: true,
            message: 'Imagen subida correctamente',
            data: image
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al subir imagen'
        });
    }
};

export const remove = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const result = await deleteImage(id);

        return res.status(200).json({
            success: true,
            ...result
        });

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Error al eliminar imagen'
        });
    }
};

export const getById = async (
    req: Request,
    res: Response
): Promise<Response> => {
    try {
        const id = Number(req.params.id);
        const image = await getImageById(id);

        return res.status(200).json({
            success: true,
            data: image
        });

    } catch (error) {
        return res.status(404).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : 'Imagen no encontrada'
        });
    }
};