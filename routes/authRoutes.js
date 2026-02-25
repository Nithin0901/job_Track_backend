import express from 'express';
import { 
  registerUser, loginUser, googleLogin, 
  sendOtp, verifyOtp, changePassword, updateProfile // <-- Import it here
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/google', googleLogin);
router.post('/send-otp', sendOtp);
router.post('/verify-otp', verifyOtp);
router.put('/password', protect, changePassword);
router.put('/profile', protect, updateProfile); // <-- Add this line

export default router;