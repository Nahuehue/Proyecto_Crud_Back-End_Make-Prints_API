import { ProductsModel } from '../models/products.model.js';

export const ProductsService = {
    // trae todo el catalogo 
    listarTodos: async () => {
        return await ProductsModel.getAll();
    },

    // busca por el id que viene de la url
    buscarPorId: async (id) => {
        return await ProductsModel.getById(id);
    },

    // armamos el objeto con lo que viene del body
    crearNuevo: async (datosProducto) => {
        const precioFormateado = parseFloat(datosProducto.price) || 0;
        
        const nuevoProducto = {
            title: datosProducto.title || 'Sin titulo',
            price: precioFormateado,
            category: datosProducto.category || 'General',
            description: datosProducto.description || '',
            image: datosProducto.image || ''
        };

        return await ProductsModel.create(nuevoProducto);
    },

    // borra el producto usando el id
    eliminar: async (id) => {
        return await ProductsModel.delete(id);
    }
};