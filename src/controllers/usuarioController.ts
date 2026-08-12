import type { Request, Response } from 'express';

import Usuario from '../models/usuario.js';

export async function crearUsuario(
  req: Request,
  res: Response
) {
  try {
    const usuario = await Usuario.create(req.body);

    return res.status(201).json(usuario);
  } catch (error: unknown) {
    return res.status(400).json({
      error: error instanceof Error
        ? error.message
        : 'Error al crear usuario'
    });
  }
}

export async function listarUsuarios(
  req: Request,
  res: Response
) {
  try {
    const usuarios = await Usuario.findAll();

    return res.json(usuarios);
  } catch (error: unknown) {
    return res.status(500).json({
      error: error instanceof Error
        ? error.message
        : 'Error al listar usuarios'
    });
  }
}

export async function obtenerUsuario(
  req: Request<{ id: string }>,
  res: Response
) {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número'
    });
  }

  const usuario = await Usuario.findByPk(id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  return res.json(usuario);
}

export async function actualizarUsuario(
  req: Request<{ id: string }>,
  res: Response
) {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número'
    });
  }

  const usuario = await Usuario.findByPk(id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  try {
    await usuario.update(req.body);

    return res.json(usuario);
  } catch (error: unknown) {
    return res.status(400).json({
      error: error instanceof Error
        ? error.message
        : 'Error al actualizar usuario'
    });
  }
}

export async function eliminarUsuario(
  req: Request<{ id: string }>,
  res: Response
) {
  const id = Number(req.params.id);

  if (isNaN(id)) {
    return res.status(400).json({
      error: 'El ID debe ser un número'
    });
  }

  const usuario = await Usuario.findByPk(id);

  if (!usuario) {
    return res.status(404).json({
      error: 'Usuario no encontrado'
    });
  }

  await usuario.destroy();

  return res.status(204).send();
}