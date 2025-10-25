import express from 'express';
import {
  signup,
  signin,
  logout,
  isAuth,
  forgotPassword,
  resetPassword,
} from '../controllers/authController.js';
import { requireAuth, cookieParserMiddleware } from '../middleware/authMiddleware.js';
// import { requireAuth } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(cookieParserMiddleware());

// signup
router.post('/signup', signup);

// signin
router.post('/login', signin);

// logout
router.post('/logout',requireAuth, logout);

// is-auth (protected)
router.get('/is-auth', requireAuth, isAuth);

// forgot password
router.post('/forgot-password', forgotPassword);


// reset password
router.post('/reset-password', resetPassword);


export default router;
