var express = require('express');
var router = express.Router();
const token = require('../auth/token_jwt')


const profileC = require('../controllers/profile.controller');

router.post('/new_profiles', token.checkToken, profileC.newProfiles);
router.post('/profile_details', profileC.profileDetails);
router.post('/profile_details2', token.checkToken, profileC.profileDetails2);

router.post('/update_pi_data', profileC.updatePI);
router.post('/update_ci_data', profileC.updateCI);
router.post('/update_ri_data', profileC.updateRI);
router.post('/update_aboutmyself', profileC.updateMY);

router.post('/user_login', token.checkToken, profileC.login);
router.post('/get_gallery', token.checkToken, profileC.getGallery);
router.post('/remove_image', profileC.removePicture);
router.post('/set_profile_picture', profileC.setProfilePicture);
router.post('/send_interest', profileC.sendInterest);
router.post('/send_shotlist', profileC.sendShortlist);
router.post('/cancel_shotlist', profileC.cancelShortlist);
router.post('/shotlist_profiles', profileC.sProfiles);
router.post('/like_profiles', profileC.lProfiles);
router.post('/like_cancel', profileC.likeCancel);
router.post('/like_decline', profileC.likeDecline);
router.post('/like_accept', profileC.likeAccept);
router.post('/profile_view', profileC.profileView);
router.post('/views_profiles', profileC.viewProfiles);

router.post('/success_story', token.checkToken, profileC.successStory);
router.post('/slider_list', token.checkToken, profileC.getSliderList);

module.exports = router;