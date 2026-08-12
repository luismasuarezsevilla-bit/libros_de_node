import type { Request, Response } from "express";
import Libro from '../models/libro.js';


export async function crearLibro(req:Request, res: Response) {
    try {
        const libro = await Libro.create(req.body);
        return res.status(201).json(libro);
    } catch (error: unknown) {
        return res.status(400).json({ error: error instanceof Error ? error.message : 'Error al crear libro' });

    }
}

export async function listarLibros( req: Request, res: Response) {
    const libros = await Libro.findAll();
    return res.json(libros);
}

export async function obtenerLibro(req: Request, res:Response) {
    const libro = await Libro.findByPk(parseInt(req.params.id as string));
    if (!libro) {
        return res.status(404).json({ error: 'Libro no encontrado'});
    }
    return res.json(libro);
}

export async function actualizarLibro(req: Request, res: Response) {
  const libro = await Libro.findByPk(parseInt(req.params.id as string));
  if (!libro) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }
  try {
    await libro.update(req.body);
    return res.json(libro);
  } catch (error: unknown) {
    return res.status(400).json({ error: error instanceof Error ? error.message : 'Error al actualizar libro' });
  }
}

export async function eliminarLibro(req: Request, res: Response) {
  const libro = await Libro.findByPk(parseInt(req.params.id as string));
  if (!libro) {
    return res.status(404).json({ error: 'Libro no encontrado' });
  }
  await libro.destroy();
  return res.status(204).send();
}
