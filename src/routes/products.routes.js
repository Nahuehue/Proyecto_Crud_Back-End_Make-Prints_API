import { Router } from 'express';
import { ProductsController } from '../controllers/products.controller.js'; 
import { validarJWT } from '../middlewares/auth.middleware.js'; 

const router = Router();
// publicos (Gets)
router.get('/', ProductsController.getProducts);
router.get('/:id', ProductsController.getProductById);

//privados (post y deletes)
router.post('/create', validarJWT, ProductsController.createProduct);
router.delete('/:id', validarJWT, ProductsController.deleteProduct);

export default router;