var express = require('express');
var router = express.Router();
const token = require('../auth/token_jwt')
const jwt = require("jsonwebtoken");

const userC = require('../controllers/user.controller');

router.post('/token', userC.token);
router.get('/membership_plan', token.checkToken , userC.membershipPlan);
router.post('/check_membership_plan', userC.membershipPlanCheck);
router.post('/check_membership_plan2', userC.membershipPlanCheck2);
router.post('/plan_visit', userC.planVisit);
router.post('/plan_tran', userC.planTran);
router.post('/update_plan_tran', userC.planTranUpdate);
router.post('/update_user_plan', userC.updateUserPlan);
router.post('/change_profile_status', userC.profileStatus);
router.post('/change_password', userC.changePassword);
router.post('/check_plan_contacts', userC.checkPlan);

router.post('/search_dash', token.checkToken, userC.searchDash);
router.post('/search_dash_pagination', token.checkToken, userC.searchDashP);

router.post('/thirty_plus_profiles', token.checkToken, userC.thirtyPlus);
router.post('/thirty_plus_pagination', token.checkToken, userC.thirtyPlusP);

router.post('/divorce_profiles', token.checkToken, userC.divorceProfiles);
router.post('/divorce_pagination', token.checkToken, userC.divorceProfilesP);

router.post('/disability_profiles', token.checkToken, userC.disabilityProfiles);
router.post('/disability_pagination', token.checkToken, userC.disabilityProfilesP);

router.post('/advance_search', token.checkToken, userC.advanceSearch);
router.post('/advance_search_pagination', token.checkToken, userC.advanceSearchP);

router.post('/update_token', token.checkToken, userC.updateToken);
router.get('/company_contacts', token.checkToken, userC.companyContacts);
router.post('/send_feedback', token.checkToken, userC.sendFeedback);

router.post('/new_profiles', token.checkToken, userC.newProfiles);
router.post('/new_profiles_pagination', token.checkToken, userC.newProfilesP);

router.post('/need_partners', token.checkToken, userC.needPartners);
router.post('/need_partners_pagination', token.checkToken, userC.needPartnersP);

router.post('/widow_profiles', token.checkToken, userC.widowProdiles);
router.post('/widow_profiles_pagination', token.checkToken, userC.widowProdilesP);

router.post('/forgot_password', token.checkToken, userC.forgotPassword);

router.post('/send_notification_to_all', token.checkToken, userC.sendNotificationAll);
router.post('/send_notification_single', token.checkToken, userC.sendNotificationSingle);
router.post('/send_notification_profile', token.checkToken, userC.sendNotificationProfile);
router.post('/send_notification_profile_single', token.checkToken, userC.sendNotificationProfileSingle);

router.post('/get_all_city_ids', token.checkToken, userC.getCitiesIds);

router.get('/get_report_list', token.checkToken, userC.getReportList);
router.post('/report_profile', token.checkToken, userC.reportProfile);

router.post('/init_tran', userC.initTran);
router.post('/phonepe_callback', userC.phonePeCallback);
router.post('/check_payment_status', userC.checkPaymentStatus);
router.post('/payment_history', userC.paymentHistory);


router.post('/update_user_plan_admin', token.checkToken, userC.updateUserPlanAdmin);

module.exports = router;