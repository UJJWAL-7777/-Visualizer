import { Router } from 'express';
import {
  listAlgorithms,
  getAlgorithmCategories,
  getAlgorithmBySlug,
} from '../controllers/algorithmController.js';

const router = Router();

router.get('/', listAlgorithms);
router.get('/categories', getAlgorithmCategories);
router.get('/:slug', getAlgorithmBySlug);

export default router;
