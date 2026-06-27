export interface CreateAdministratorDTO {
  nombre_completo: string;
  correo: string;
  telefono: string;
  password_hash: string;
  cargo: string;
  estado_cuenta?: string;
}

export interface UpdateAdministratorDTO {
  nombre_completo: string;
  correo: string;
  telefono: string;
  cargo: string;
  estado_cuenta: string;
}