import express from 'express';
import jogosRoutes from './routes/jogos.routes.js';
import usuarioRoutes from './routes/usuario.routes.js';
import { tratarErros } from './middlewares/tratarErros.js';

const app = express();
const porta = 3000;

app.use(express.json());
app.use('/jogos', jogosRoutes);
app.use('/usuarios', usuarioRoutes);
app.use(tratarErros);


app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});