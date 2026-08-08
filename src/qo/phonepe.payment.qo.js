var conn = require('../config/db');
var md5 = require('md5');


const date = require('date-and-time');

exports.updatePaymentQO = async (order_id, status, responseDataStrung, p_id, mid) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `UPDATE payments SET payment_id = ? , order_id = ?,  payment_mode = ?, completion_datetime = ?, status = ?, trn_id = ? ,res_json  = ? WHERE p_id = ?;`;
        conn.query(qry, [order_id, order_id, "PHONEPE", dateTime, status, mid, responseDataStrung, p_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getPlanData = async (plan_id) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM membership_plans WHERE id = ?`;
        conn.query(qry, [plan_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.insertUserPlanQO = async (profile_id, transId, plan_id, planDetails) => {

    console.log('profile_id', profile_id);
    console.log('transId', transId);
    console.log('planDetails', planDetails);
    
    var ourDate = new Date();
    var pastDate = ourDate.getDate() + planDetails.validity;
    ourDate.setDate(pastDate);
    const dateTime2 = date.format(ourDate, 'YYYY-MM-DD');

    //Log the date to our web console.
    console.log("dateTime2", dateTime2);

    return new Promise((resolve, reject) => {

        var qry = `INSERT INTO user_plans (profile_id, payment_id , plan_id, end_date, remaining_contact_views, magazine_eligibility) VALUES (?,?,?,?,?,?);`;
        conn.query(qry, [profile_id, transId, plan_id,  dateTime2, planDetails.contacts, planDetails.magazine_eligibility], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}