import SuperHero from '../models/superHero.mjs';
import Repository from './Repository.mjs';

class SuperHeroRepository extends Repository {
    async obtenerPorId(id) {
        return await SuperHero.findById(id);
    }
    async obtenerTodos() {
        return await SuperHero.find({});
    }
    async buscarPorAtributo(atributo, valor) {
        //RESOLVER
        return await SuperHero.find({ [atributo]: valor });
    }
    async obtenerMayoresDe30() {
        //RESOLVER
       return await SuperHero.find({ edad: { $gt: 30 } });

    }
    async crear(superheroe) {
        const nuevoSuperheroe = new SuperHero(superheroe);
        return await nuevoSuperheroe.save();
    }
        // Actualizar superhéroe
       async actualizar(id, data) {
         await SuperHero.findByIdAndUpdate(id, data, { new: true });
         return await SuperHero.find();
    }
    //Borrar superhéroe por id
       async borrar(id) {
        const superheroeBorrado = await SuperHero.findByIdAndDelete(id);
        if (!superheroeBorrado) {
            throw new Error('Superhéroe no encontrado');
        }
        return superheroeBorrado;
    }
    //Borrar superhéroe por nombre
    async borrarPorNombre(nombre) {
    const superheroeBorrado = await SuperHero.findOneAndDelete({ nombreSuperheroe: nombre });
    if (!superheroeBorrado) {
        throw new Error('Superhéroe no encontrado');
    }
    return superheroeBorrado;
}
}

export default new SuperHeroRepository();


