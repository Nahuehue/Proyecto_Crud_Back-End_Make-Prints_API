import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

export const validarJWT = (req, res, next) => {
    const authHeader = req.headers['authorization'];

    // rebota si no mandan el header
    if (!authHeader) {
        return res.status(401).json({ error: "Falta token de autenticacion" });
    }

    // corta el string para sacar el "Bearer"
    const partes = authHeader.split(' ');
    const tipo = partes[0];
    const token = partes[1];

    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ error: "Formato de token incorrecto" });
    }

    try {
        // verifica que el token sea valido con el secret
        const verificado = jwt.verify(token, process.env.JWT_SECRET);
        req.usuario = verificado;
        next(); // pasa a la siguiente funcion
    } catch (error) {
        return res.status(403).json({ error: "Token invalido o expirado" });
    }
};