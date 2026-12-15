import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';


const caminhoBanco = fileURLToPath(new URL('./catalogo.db', import.meta.url)); 
const caminhoSchema = new URL('./schema.sql', import.meta.url);

const db = new DatabaseSync(caminhoBanco);
db.exec(readFileSync(caminhoSchema, 'utf8'));


export default db;
