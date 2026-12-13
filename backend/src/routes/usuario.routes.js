import { Router } from 'express';
import { usuarioController } from '../controllers/usuario.controller.js';
import { usuarioJogoController } from '../controllers/usuario.jogo.controller.js';

const router = Router ();

router.post('/', usuarioController.criar);
router.get('/:id', usuarioController.buscarPorId);
router.post('/:id/jogos', usuarioJogoController.criar);
router.get('/:id/jogos', usuarioJogoController.listar);

export default router;