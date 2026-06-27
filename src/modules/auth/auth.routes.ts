import { Router } from 'express';
import { login } from './auth.controller';
import { loginValidation } from './auth.validation';

const router = Router();

router.post('/login', loginValidation, login);

export default router;
