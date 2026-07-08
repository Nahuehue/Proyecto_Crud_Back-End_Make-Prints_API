import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

import productsRouter from './src/routes/products.routes.js';
import authRouter from './src/routes/auth.routes.js';

dotenv.config();

const app = express();

// middlewares globales
app.use(cors()); 
app.use(bodyParser.json());

// endpoints principales
app.use('/api/products', productsRouter);
app.use('/auth', authRouter);

// ruta base para ver si funca
app.get('/', (req, res) => {
    res.status(200).json({
        empresa: "Make Prints",
        status: "Online"
    });
});

// manejo del error 404 por si se equivocan
app.use((req, res, next) => {
    res.status(404).json({
        error: "Ruta no encontrada",
        mensaje: `La ruta ${req.originalUrl} con el metodo ${req.method} no existe.`
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});