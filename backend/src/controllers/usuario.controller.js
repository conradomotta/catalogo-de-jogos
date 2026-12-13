import { usuarioService } from "../services/usuario.services.js";

export const usuarioController = {
    criar(req, res) {
        const {id, nome} = usuarioService.criar(req.body);
        res.status(201).json({ id, nome});
    },

    buscarPorId(req,res) {
        const { id, nome} = usuarioService.buscarPorId(req.params.id);
        res.json({ id, nome});
    },
};