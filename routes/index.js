const express = require('express');
const router = express.Router();
const controller = require('../controllers/booksController');

router.post('/collection/books', controller.createBooksCollection);
router.post('/collection/authors', controller.createAuthorsImplicit);
router.post('/collection/logs/capped', controller.createLogsCapped);
router.post('/collection/books/index', controller.createBooksIndex);
router.post('/books', controller.insertOneBook);
router.post('/books/batch', controller.insertManyBooks);
router.post('/logs', controller.insertLog);
router.patch('/books/Future', controller.updateBookFuture);
router.get('/books/title', controller.findBookByTitle);
router.get('/books/year', controller.findBooksByYearRange);
router.get('/books/genre', controller.findBooksByGenre);
router.get('/books/skip-limit', controller.skipLimitSortBooks);
router.get('/books/year-integer', controller.findYearInteger);
router.get('/books/exclude-genres', controller.excludeGenres);
router.delete('/books/before-year', controller.deleteBeforeYear);
router.get('/books/aggregate1', controller.aggregate1);
router.get('/books/aggregate2', controller.aggregate2);
router.get('/books/aggregate3', controller.aggregate3);
router.get('/books/aggregate4', controller.aggregate4);

module.exports = router;