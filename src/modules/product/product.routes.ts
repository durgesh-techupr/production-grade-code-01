import { Router } from 'express';
import {
    getProducts,
    getProduct,
    createProduct,
    updateProduct,
    deleteProduct,
} from './product.controller';
import { protect, authorize } from '../../middlewares/auth';
import { validate } from '../../middlewares/validate';
import { productSchema } from './product.validation';

const router = Router();

router.get('/', getProducts);
// #swagger.tags = ['Products']
// #swagger.description = 'Get all products'

router.get('/:id', getProduct);
// #swagger.tags = ['Products']
// #swagger.description = 'Get a single product by ID'

// Protected routes (Admin only for management)
router.use(protect);
router.use(authorize('admin'));

router.post('/', validate(productSchema), createProduct);
// #swagger.tags = ['Products']
// #swagger.description = 'Create a new product (Admin only)'
// #swagger.security = [{ "bearerAuth": [] }]

router.put('/:id', validate(productSchema), updateProduct);
// #swagger.tags = ['Products']
// #swagger.description = 'Update a product (Admin only)'
// #swagger.security = [{ "bearerAuth": [] }]

router.delete('/:id', deleteProduct);
// #swagger.tags = ['Products']
// #swagger.description = 'Delete a product (Admin only)'
// #swagger.security = [{ "bearerAuth": [] }]

export default router;
