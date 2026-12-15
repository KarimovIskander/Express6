import { Router } from 'express';
import userController from '../controllers/UserController';

const router = Router();

router.post('/registration', userController.registration);
router.post('/login', userController.login);
router.get('/activate/:link', userController.activate);
router.post('/forgot-password', userController.forgotPassword);
router.post('/reset-password/:token', userController.resetPassword);
router.get('/check', userController.check);

router.post('/', userController.create);
router.get('/', userController.getAll);
router.get('/:id', userController.getOne);
router.put('/:id', userController.update);
router.delete('/:id', userController.delete);

export default router;