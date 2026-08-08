var express = require('express');
var router = express.Router();

const payment_controller = require('../controllers/payment.controller');

router.post('/',  payment_controller.payment);

router.get('/:merchant_transaction_id', payment_controller.payment_status);

module.exports = router;