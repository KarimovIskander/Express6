import { Router } from 'express';
import orderItemController from '../controllers/OrderItemController';

const router = Router();

router.post('/', orderItemController.create);
router.get('/', orderItemController.getAll);
router.get('/:id', orderItemController.getOne);
router.put('/:id', orderItemController.update);
router.delete('/:id', orderItemController.delete);

export default router;