import type { Request, Response } from 'express';
import Reserva from '../models/reserva.js';
import Usuario from '../models/usuario.js';
import Libro from '../models/libro.js';

export async function crearReserva(req: Request, res: Response) {
  const { usuarioId, libroId } = req.body;

  if (!usuarioId || !libroId) {
    return res.status(400).json({ error: 'usuarioId y libroId son requeridos' });
  }

  const usuario = await Usuario.findByPk(usuarioId);
  if (!usuario) {
    return res.status(404).json({ error: 'Usuario no encontrado' });
  }

  const libro = await Libro.findByPk(libroId);
  if (!libro) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }

  const reservaPendiente = await Reserva.findOne({
    where: {
      UsuarioId: usuarioId,
      estado: 'pendiente',
    },
  });

  if (reservaPendiente) {
    return res.status(400).json({ error: 'El usuario ya tiene una reserva pendiente' });
  }

  const reserva = await Reserva.create({ UsuarioId: usuarioId, LibroId: libroId });
  return res.status(201).json(reserva);
}

export async function devolverLibro(req: Request, res: Response) {
  const { reservaId, usuarioId, libroId } = req.body;

  let reserva;
  if (reservaId) {
    reserva = await Reserva.findByPk(reservaId);
  } else if (usuarioId && libroId) {
    reserva = await Reserva.findOne({
      where: {
        UsuarioId: usuarioId,
        LibroId: libroId,
        estado: 'pendiente',
      },
    });
  } else {
    return res.status(400).json({ error: 'reservaId o usuarioId y libroId son requeridos' });
  }

  if (!reserva || (reserva as any).estado !== 'pendiente') {
    return res.status(404).json({ error: 'Reserva pendiente no encontrada' });
  }

  (reserva as any).estado = 'completada';
  await reserva.save();

  return res.json(reserva);
}
