"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.createProduct = exports.findProductByName = exports.getProductById = exports.getAllProducts = void 0;
const database_1 = __importDefault(require("../../config/database"));
const getAllProducts = async () => {
    const result = await database_1.default.query `
        SELECT *
        FROM Productos
        ORDER BY id_producto DESC
    `;
    return result.recordset;
};
exports.getAllProducts = getAllProducts;
const getProductById = async (id) => {
    const result = await database_1.default.query `
        SELECT *
        FROM Productos
        WHERE id_producto = ${id}
    `;
    return result.recordset[0];
};
exports.getProductById = getProductById;
const findProductByName = async (nombre) => {
    const result = await database_1.default.query `
        SELECT id_producto
        FROM Productos
        WHERE nombre = ${nombre}
    `;
    return result.recordset[0];
};
exports.findProductByName = findProductByName;
const createProduct = async (product) => {
    const result = await database_1.default.query `
        INSERT INTO Productos(

            nombre,
            descripcion,
            id_categoria,
            id_productor,
            precio_referencia,
            unidad_medida,
            disponible,
            estado_producto

        )

        OUTPUT INSERTED.id_producto

        VALUES(

            ${product.nombre},
            ${product.descripcion},
            ${product.id_categoria},
            ${product.id_productor},
            ${product.precio_referencia ?? null},
            ${product.unidad_medida},
            ${product.disponible ?? true},
            ${product.estado_producto}

        )
    `;
    return result.recordset[0];
};
exports.createProduct = createProduct;
const updateProduct = async (id, product) => {
    await database_1.default.query `

        UPDATE Productos

        SET

            nombre=${product.nombre},
            descripcion=${product.descripcion},
            id_categoria=${product.id_categoria},
            id_productor=${product.id_productor},
            precio_referencia=${product.precio_referencia ?? null},
            unidad_medida=${product.unidad_medida},
            disponible=${product.disponible ?? true},
            estado_producto=${product.estado_producto}

        WHERE id_producto=${id}

    `;
};
exports.updateProduct = updateProduct;
const deleteProduct = async (id) => {
    await database_1.default.query `
        DELETE FROM Productos
        WHERE id_producto=${id}
    `;
};
exports.deleteProduct = deleteProduct;
