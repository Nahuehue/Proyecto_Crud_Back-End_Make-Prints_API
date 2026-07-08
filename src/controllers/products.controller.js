import { ProductsService } from '../services/products.service.js';

export const ProductsController = {
    // get de todos los productos
    getProducts: async (req, res) => {
        try {
            const productos = await ProductsService.listarTodos();
            res.status(200).json(productos);
        } catch (error) {
            res.status(500).json({ error: "Error de servidor", detalle: error.message });
        }
    },

    // get de un solo producto usando el id de la url
    getProductById: async (req, res) => {
        try {
            const { id } = req.params;
            const producto = await ProductsService.buscarPorId(id);
            
            if (!producto) {
                return res.status(404).json({ error: "Producto no encontrado" });
            }
            
            res.status(200).json(producto);
        } catch (error) {
            res.status(500).json({ error: "Error de servidor", detalle: error.message });
        }
    },

    // post para crear producto nuevo
    createProduct: async (req, res) => {
        try {
            const datos = req.body;
            
            // validacion basica del titulo
            if (!datos.title) {
                return res.status(400).json({ error: "El titulo es obligatorio" });
            }

            const nuevo = await ProductsService.crearNuevo(datos);
            res.status(201).json({ producto: nuevo });
        } catch (error) {
            res.status(500).json({ error: "Error al crear producto", detalle: error.message });
        }
    },

    // delete para borrar un producto por id
    deleteProduct: async (req, res) => {
        try {
            const { id } = req.params;
            
            // se fija si existe antes de borrar
            const existe = await ProductsService.buscarPorId(id);
            if (!existe) {
                return res.status(404).json({ error: "El producto no existe" });
            }

            await ProductsService.eliminar(id);
            res.status(200).json({ mensaje: "Producto eliminado correctamente" });
        } catch (error) {
            res.status(500).json({ error: "Error al eliminar", detalle: error.message });
        }
    }
};