import { Router } from 'express';
import categoryController from '../controllers/CategoryController';

const router = Router();

router.post('/', categoryController.create);
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getOne);
router.put('/:id', categoryController.update);
router.delete('/:id', categoryController.delete);

export default router;