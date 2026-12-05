import { Router } from 'express';
import { analyzeRequest, getHealth } from '../controllers/analyzeController.js';

const router = Router();

router.get('/health', getHealth);
router.post('/analyze', analyzeRequest);

export default router;
