// usuario harcodeado para que pruebe el profe
const ADMIN_USER = {
    email: "admin@makeprints.com",
    password: "password123"
};

export const AuthModel = {
    // validacion basica de credenciales
    validarCredenciales: async (email, password) => {
        if (email === ADMIN_USER.email && password === ADMIN_USER.password) {
            return { email: ADMIN_USER.email, rol: "admin" };
        }
        return null;
    }
};