var express = require('express');
var router = express.Router();
var multer  = require('multer');
var path = require("path");
const token = require('../auth/token_jwt')


const registrationC = require('../controllers/registration.controller');

router.post('/update_whatsapp_details', token.checkToken, registrationC.updateWhatsappDetails);
router.get('/reg_data', token.checkToken, registrationC.getRegData);
router.get('/reg_pi_data', token.checkToken, registrationC.getRegPIData);
router.get('/reg_ri_data', token.checkToken, registrationC.getRegRIData);
router.get('/reg_ei_data', token.checkToken, registrationC.getRegEIData);
router.get('/reg_fi_data', token.checkToken, registrationC.getRegFIData);
router.get('/reg_all_data', token.checkToken, registrationC.getRegAllData);
router.post('/get_states', token.checkToken, registrationC.getState);
router.post('/get_cities', token.checkToken, registrationC.getCity);
router.post('/user_reg', token.checkToken, registrationC.userReg);
router.post('/pi_update', registrationC.piUpdate);
router.post('/ri_update', registrationC.riUpdate);
router.post('/ci_update', registrationC.ciUpdate);
router.post('/ei_update', registrationC.eiUpdate);
router.post('/fi_update', registrationC.fiUpdate);
router.post('/partner_p_update', registrationC.partnerPreUpdate);

// var upload = multer({
// 	dest: path.join(__dirname,  '../../public/uploads')
// });

// router.post("/upload", upload.single('foo'), (req, res, next) => {
  
// 	res.json({
// 		"file" : req.file
// 	})
	
// });










module.exports = router;