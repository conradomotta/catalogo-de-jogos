import express from 'express';
import jogosRoutes from './routes/jogos.routes.js';

const app = express();
const porta = 3000;

app.use('/jogos', jogosRoutes);


app.listen(porta, () => {
    console.log(`Servidor rodando em http://localhost:${porta}`);
});