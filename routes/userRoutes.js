import express from 'express';
import { getUsers, addUser } from '../controllers/userController.js';
import { sendMail } from '../controllers/contactController.js';

const router = express.Router();

router.get('/', getUsers);
router.post('/', addUser);
router.post('/send',sendMail);

export default router;
