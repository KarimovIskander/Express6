import { Router } from 'express';
import reviewController from '../controllers/ReviewController';

const router = Router();

router.post('/', reviewController.create);
router.get('/', reviewController.getAll);
router.get('/:id', reviewController.getOne);
router.put('/:id', reviewController.update);
router.delete('/:id', reviewController.delete);

export default router;