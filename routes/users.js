var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/test', function(req, res, next) {
  res.send('respond with a resource');
});


router.post('/test2', function(req, res, next) {
  res.send(req.body);
});

module.exports = router;
