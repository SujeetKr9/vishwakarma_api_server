var express = require('express');
var router = express.Router();
const token = require('../auth/token_jwt')
const jwt = require("jsonwebtoken");

const paymentC = require('../controllers/phonepe.payment.controller');

router.post('/get_phonepe_token', token.checkToken , paymentC.getPhonePeToken);
router.post('/create_phonepe_order', token.checkToken , paymentC.createPhonepeOrder);
router.post('/create_phonepe_order_sdk', token.checkToken , paymentC.createPhonepeOrderSDK);
router.post('/check_phonepe_payment_status', token.checkToken , paymentC.checkPhonepePaymentStatus);

module.exports = router;