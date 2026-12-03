import { Router } from 'express';
import { jogosController } from '../controllers/jogos.controller.js';

const router = Router();

router.get('/', jogosController.listar);

export default router;