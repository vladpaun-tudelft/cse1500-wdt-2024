const express = require('express');
const path = require('path')

const router = express.Router();

router.get('/books', (req, res, next) => {
  const books = req.session.books || [];
  let html = "<ul>"
  for (let book of books) {
    html += "<li>" + book + "</li>"
  }
  html += "</ul>"
  res.status(200).send(html)
})
router.get('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, '..', 'views', 'home.html'))
});
router.use('/', (req, res, next) => {
  res.sendFile(path.join(__dirname, '..', 'views', '404.html'))
})

module.exports = router;