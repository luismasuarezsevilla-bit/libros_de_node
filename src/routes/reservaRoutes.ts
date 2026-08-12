import  Express  from "express";
import { crearReserva, devolverLibro } from "../controllers/reservaController.js"; 

const router = Express.Router()

    router.post('/', crearReserva);
    router.post('/devolver', devolverLibro);

    export default router;