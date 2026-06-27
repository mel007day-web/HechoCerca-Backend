import { Request, Response, NextFunction } from 'express';

export const errorHandler = (
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error('Error:', err);

    return res.status(500).json({
        success: false,
        message: err.message || 'Error interno del servidor',
        ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    });
};

export const notFound = (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    return res.status(404).json({
        success: false,
        message: `Ruta ${req.originalUrl} no encontrada`
    });
};