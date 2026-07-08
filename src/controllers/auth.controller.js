import { AuthService } from '../services/auth.service.js';

export const AuthController = {
    // controlador del login
    login: async (req, res) => {
        try {
            const { email, password } = req.body;

            // controla campos vacios
            if (!email || !password) {
                return res.status(400).json({ error: "Campos incompletos" });
            }

            const token = await AuthService.login(email, password);

            // si el servicio devuelve null tira el 401
            if (!token) {
                return res.status(401).json({ error: "Credenciales incorrectas" });
            }

            res.status(200).json({
                token: `Bearer ${token}`
            });

        } catch (error) {
            res.status(500).json({ error: "Error en login", detalle: error.message });
        }
    }
};