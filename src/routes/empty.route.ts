import { Router } from 'express';
import { sayHello } from '../controllers/empty.controller';

const router = Router();

router.get('/', sayHello);

export default router;