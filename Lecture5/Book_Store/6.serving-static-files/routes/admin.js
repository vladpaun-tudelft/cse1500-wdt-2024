const express = require('express');
const router = express.Router();
const path = require('path');

router.get('/add-book', (req, res, next) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'add-book.html'));
});
  
router.post('/add-book', (req, res, next) => {
  if (!req.session.books) {
    req.session.books = []
  }
  req.session.books.push(req.body.title)
  res.redirect('/books');
});
router.use('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, '..', 'views', '404.html'))
})
  
  module.exports = router;