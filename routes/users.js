var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Got a GET request at /users');
});

/* POST users listing. */
router.post('/', (req, res) => {
  res.send('Got a POST request at /users');
})

/* PUT users listing. */
router.put('/', (req, res) => {
  res.send('Got a PUT request at /users')
})

/* DELETE users listing. */
router.delete('/', (req, res) => {
  res.send('Got a DELETE request at /users')
})

module.exports = router;
