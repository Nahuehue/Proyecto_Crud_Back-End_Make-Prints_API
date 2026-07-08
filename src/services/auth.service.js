import jwt from 'jsonwebtoken';
import { AuthModel } from '../models/auth.model.js';
import dotenv from 'dotenv';

dotenv.config();

export const AuthService = {
    login: async (email, password) => {
        // busca si el usuario y la clave matchean
        const usuario = await AuthModel.validarCredenciales(email, password);
        
        if (!usuario) {
            return null;
        }

        // si esta todo bien, firma el token con el secret del env
        const token = jwt.sign(
            { email: usuario.email, rol: usuario.rol },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        );

        return token;
    }
};