import { Router } from 'express';
import { listarJogos } from '../controllers/jogos.controller.js';

const router = Router();

router.get('/', listarJogos);

export default router;