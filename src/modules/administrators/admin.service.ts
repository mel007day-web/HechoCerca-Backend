import {
  getAllAdministrators,
  getAdministratorById,
  findAdministratorByEmail,
  createAdministrator,
  updateAdministrator,
  deleteAdministrator
} from './admin.repository';

import {
  CreateAdministratorDTO,
  UpdateAdministratorDTO
} from './admin.types';

export const getAdministrators = async () => {
  return await getAllAdministrators();
};

export const getAdministrator = async (id: number) => {
  const administrator = await getAdministratorById(id);

  if (!administrator) {
    throw new Error('Administrador no encontrado');
  }

  return administrator;
};

export const registerAdministrator = async (
  data: Omit<CreateAdministratorDTO, 'password_hash'> & {
    password: string;
  }
) => {
  const exists = await findAdministratorByEmail(data.correo);

  if (exists) {
    throw new Error('El correo ya está registrado');
  }

  const administrator = await createAdministrator({
    nombre_completo: data.nombre_completo,
    correo: data.correo,
    telefono: data.telefono,
    password_hash: data.password,
    cargo: data.cargo,
    estado_cuenta: data.estado_cuenta || 'activo'
  });

  return administrator;
};

export const editAdministrator = async (
  id: number,
  data: UpdateAdministratorDTO
) => {
  const administrator = await getAdministratorById(id);

  if (!administrator) {
    throw new Error('Administrador no encontrado');
  }

  const email = await findAdministratorByEmail(data.correo);

  if (email && email.id_admin !== id) {
    throw new Error('El correo ya está registrado');
  }

  await updateAdministrator(id, data);

  return await getAdministratorById(id);
};

export const removeAdministrator = async (id: number) => {
  const administrator = await getAdministratorById(id);

  if (!administrator) {
    throw new Error('Administrador no encontrado');
  }

  await deleteAdministrator(id);

  return {
    message: 'Administrador eliminado correctamente'
  };
};