import {obtenerSuperheroePorId, obtenerTodosLosSuperheroes, buscarSuperheroesPorAtributo, obtenerSuperheroesMayoresDe30, crearSuperheroe, actualizarSuperheroe, borrarSuperheroe, borrarSuperheroePorNombre} from '../services/superheroesService.mjs';

import {renderizarSuperheroe, renderizarListaSuperheroes} from '../views/responseView.mjs';

export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);
        if (!superheroe) {
            return res.status(404).send({mensaje:'Superhéroe no encontrado'});
        }

        const superheroeFormateados = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateados);
    } catch (error) {
        res.status(500).send({mensaje:'Error al obtener el superhéroe', error: error.message});
    }
}
export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({mensaje:'Error al obtener los superhéroes', error: error.message});
    }
}
export async function buscarSuperheroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send({mensaje:'No se encontraron superhéroes con ese atributo'});
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({mensaje:'Error al buscar los superhéroes', error: error.message});
    }
}

export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send({mensaje:'No se encontraron superhéroes mayores de 30 años'});
        }
        const superheroesFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(500).send({mensaje:'Error al obtener los superhéroes mayores de 30 años', error: error.message});
    }
}

//Crear superhéroe
export async function crearSuperheroeController(req, res) {
    try {
        const superheroeCreado = await crearSuperheroe(req.body);
        const superheroeFormateado = renderizarSuperheroe(superheroeCreado);
        res.status(201).json(superheroeFormateado);
    } catch (error) {
        res.status(400).send({ mensaje: 'Error al crear el superhéroe', error: error.message });
    }
}

//Actualizar superhéroe
export async function actualizarSuperheroeController(req, res) {
    try {
        const { id } = req.params;
        const superheroesActualizados = await actualizarSuperheroe(id, req.body);
        const superheroesFormateados = renderizarListaSuperheroes(superheroesActualizados);
        res.status(200).json(superheroesFormateados);
    } catch (error) {
        res.status(400).send({ mensaje: 'Error al actualizar el superhéroe', error: error.message });
    }
}

//Borrar superhéroe por id
export async function borrarSuperheroeController(req, res) {
    try {
        const { id } = req.params;
        const superheroeBorrado = await borrarSuperheroe(id);
        if (!superheroeBorrado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        const superheroeFormateado = renderizarSuperheroe(superheroeBorrado);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(400).send({ mensaje: 'Error al borrar el superhéroe', error: error.message });
    }
}
// Borrar superhéroe por nombre

export async function borrarSuperheroePorNombreController(req, res) {
    try {
        const { nombre } = req.params;
        const superheroeBorrado = await borrarSuperheroePorNombre(nombre);
        if (!superheroeBorrado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        const superheroeFormateado = renderizarSuperheroe(superheroeBorrado);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(400).send({ mensaje: 'Error al borrar el superhéroe', error: error.message });
    }
}
