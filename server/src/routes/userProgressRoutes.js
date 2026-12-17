import { Router } from 'express';
import {
  addBookmark,
  getDashboardData,
  recordProgress,
  removeBookmark,
} from '../controllers/userProgressController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.use(protect);

router.get('/dashboard', getDashboardData);
router.post('/progress', recordProgress);
router.post('/bookmarks/:slug', addBookmark);
router.delete('/bookmarks/:slug', removeBookmark);

export default router;
