const express = require('express');
const router = express.Router();
const multer = require('multer');
const vocabController = require('../controllers/vocabController');

// Multer storage in-memory for CSV uploads
const upload = multer({ storage: multer.memoryStorage() });

// Vocabulary CRUD
router.get('/vocabularies', vocabController.getAll);
router.get('/vocabularies/:id', vocabController.getOne);
router.post('/vocabularies', vocabController.create);
router.put('/vocabularies/:id', vocabController.update);
router.delete('/vocabularies/:id', vocabController.delete);

// Practice routes
router.get('/practice/random', vocabController.getRandomPractice);
router.post('/practice/answer', vocabController.submitAnswer);

// Statistics
router.get('/statistics', vocabController.getStatistics);
router.post('/statistics/reset', vocabController.resetStatistics);

// Favorites
router.get('/favorites', vocabController.getFavorites);
router.post('/favorites', vocabController.toggleFavorite);

// CSV Import / Export
router.get('/export-csv', vocabController.exportCSV);
router.post('/import-csv', upload.single('file'), vocabController.importCSV);

module.exports = router;
