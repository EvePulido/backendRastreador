const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { verifyToken } = require('../middlewares/auth.middleware');
const rateLimit = require('express-rate-limit');

// Máximo 5 intentos de login cada 15 minutos por IP
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutos
    max: 5,
    message: {
        message: 'Demasiados intentos de inicio de sesión. Intenta de nuevo en 15 minutos.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Máximo 3 registros por hora por IP
const registerLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hora
    max: 3,
    message: {
        message: 'Demasiados intentos de registro. Intenta de nuevo en 1 hora.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

// Rutas públicas
router.post('/register', registerLimiter, authController.register); // Idealmente debería estar protegida solo para ADMIN, pero la dejamos abierta para facilitar pruebas
router.post('/login', loginLimiter, authController.login);

// Rutas protegidas (requieren token válido)
router.post('/logout', verifyToken, authController.logout);

module.exports = router;
