import bcrypt from 'bcrypt';

import {
    getAllProducers,
    getProducerById,
    findProducerByEmail,
    createProducer,
    updateProducer,
    deleteProducer,
    CreateProducerDTO,
    UpdateProducerDTO
} from './producer.repository';

export const getProducers = async () => {

    return await getAllProducers();

};

export const getProducer = async (id: number) => {

    const producer = await getProducerById(id);

    if (!producer) {
        throw new Error('Productor no encontrado');
    }

    return producer;

};

export const registerProducer = async (
    data: Omit<CreateProducerDTO, 'password_hash'> & {
        password: string;
    }
) => {

    const exists = await findProducerByEmail(data.correo);

    if (exists) {
        throw new Error('El correo ya está registrado');
    }

    const password_hash = await bcrypt.hash(data.password, 10);

    const producer = await createProducer({
        nombre_completo: data.nombre_completo,
        nombre_finca: data.nombre_finca,
        correo: data.correo,
        telefono: data.telefono,
        password_hash,
        direccion: data.direccion,
        descripcion: data.descripcion,
        foto_perfil_url: data.foto_perfil_url,
        id_ubicacion: data.id_ubicacion
    });

    return producer;

};

export const editProducer = async (
    id: number,
    data: UpdateProducerDTO & { password?: string }
) => {

    const producer = await getProducerById(id);

    if (!producer) {
        throw new Error('Productor no encontrado');
    }

    const email = await findProducerByEmail(data.correo);

    if (email && email.id_productor !== id) {
        throw new Error('El correo ya está registrado');
    }

    const updateData: any = { ...data };
    
    if (data.password) {
        updateData.password_hash = await bcrypt.hash(data.password, 10);
        delete updateData.password;
    }

    await updateProducer(id, updateData);

    return await getProducerById(id);

};

export const removeProducer = async (id: number) => {

    const producer = await getProducerById(id);

    if (!producer) {
        throw new Error('Productor no encontrado');
    }

    await deleteProducer(id);

    return {
        message: 'Productor eliminado correctamente'
    };

};
