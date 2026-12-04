import { Router } from 'express';
import { jogosController } from '../controllers/jogos.controller.js';

const router = Router();

router.get('/', jogosController.listar);
router.post('/', jogosController.criar);
router.get('/:id', jogosController.buscarPorId);
router.put('/:id', jogosController.atualizar);
router.delete('/:id', jogosController.remover);

export default router;