import express from 'express';
import {
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    crearSuperheroeController,
    actualizarSuperheroeController,
    borrarSuperheroeController,
    borrarSuperheroePorNombreController
} from '../controllers/superheroesController.mjs';

import { validarNuevoSuperheroe} from '../validation/validationRules.mjs';
import { handleValidationRules } from '../validation/errorMiddleware.mjs';


 
//Endpoints para obtener superhéroes
const router = express.Router();
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller);
router.get('/heroes/:id', obtenerSuperheroePorIdController);
router.get('/heroes', obtenerTodosLosSuperheroesController);
router.get('/heroes/buscar', buscarSuperheroesPorAtributoController);


//Endpoints para crear, actualizar y borrar superhéroes
router.post('/heroes', validarNuevoSuperheroe(), handleValidationRules, crearSuperheroeController);
router.put('/heroes/:id', actualizarSuperheroeController);
router.delete('/heroes/:id', borrarSuperheroeController);
router.delete('/heroes/nombre/:nombre', borrarSuperheroePorNombreController);


export default router;
// Nota: Asegúrar de que los nombres de las funciones en el controlador coincidan con los que has definido en tu código.

