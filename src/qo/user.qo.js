var conn = require('../config/db');
var md5 = require('md5');
const date = require('date-and-time');
const uuid = require('uuid');
let matrimonialStar = require('../utils').matrimonial;


exports.membershipPlanQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM membership_plans ORDER BY numbering ASC `;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.membershipPlanCheckQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.*,b.name FROM user_plans as a
         INNER JOIN membership_plans as b ON b.id = a.plan_id 
         WHERE a.profile_id = ? ORDER BY a.id DESC LIMIT 1`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("No Record found!");
                }

            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.planVisitQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO membership_plans_visitors (profile_id, time) VALUES (?,?)`;
        conn.query(qry, [json.profile_id, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.planTranQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    var order_id = uuid.v1()
    
    
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO payments (profile_id, plan_id, order_id, initiation_datetime, status) VALUES (?,?,?,?,?)`;
        conn.query(qry, [json.profile_id, json.plan_id, order_id, dateTime, 'INITIATED'], (err, result) => {
            if (!err) {
                resolve({ order_id: order_id, p_id: result.insertId });
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
    
    
    // return new Promise((resolve, reject) => {
    //     var qry = `INSERT INTO payments (profile_id, plan_id, order_id, initiation_datetime, status, ) VALUES (?,?,?,?,?)`;
    //     conn.query(qry, [json.profile_id, json.plan_id, order_id, dateTime, 'INITIATED'], (err, result) => {
    //         if (!err) {
    //             resolve({ order_id: order_id, p_id: result.insertId });
    //         } else {
    //             console.log(err);
    //             reject("No Record found!");
    //         }
    //     });
    // })
}

exports.planTranUpdateQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    var order_id = uuid.v1()
    return new Promise((resolve, reject) => {
        var qry = `UPDATE payments SET payment_id = ? , payment_mode = ?, completion_datetime = ?, status = ? WHERE p_id = ? and profile_id = ?`;
        conn.query(qry, [json.payment_id, json.payment_mode, dateTime, json.status, json.p_id, json.profile_id], (err, result) => {
            if (!err) {
                resolve({ order_id: order_id, p_id: result.insertId });
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.getPlanDetails = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM membership_plans WHERE id = ?`;
        conn.query(qry, [json.plan_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.updateUserPlanQO = async (json, planDetails) => {
    console.log("json", json);
    console.log("planDetails", planDetails);

    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    var order_id = uuid.v1()


    var ourDate = new Date();
    var pastDate = ourDate.getDate() + planDetails.validity;
    ourDate.setDate(pastDate);
    const dateTime2 = date.format(ourDate, 'YYYY-MM-DD');

    //Log the date to our web console.
    console.log("dateTime2", dateTime2);

    return new Promise((resolve, reject) => {

        var qry = `INSERT INTO user_plans (profile_id, payment_id , plan_id, end_date, remaining_contact_views, magazine_eligibility) VALUES (?,?,?,?,?,?)`;
        conn.query(qry, [json.profile_id, json.payment_id, json.plan_id, dateTime2, planDetails.contacts, planDetails.magazine_eligibility], (err, result) => {
            if (!err) {
                resolve(result.insertId);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.profileStatusQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET status = ? WHERE profile_id = ?`;
        conn.query(qry, [json.status, json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.getProfileDetails = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `Select status from matrimonial where profile_id = ?`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("Something went wrong please try again later!");
            }
        });
    })
}

exports.changePasswordQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET password = ? WHERE profile_id = ? AND password = ?`;
        conn.query(qry, [json.new_password, json.profile_id, json.old_password], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Please check old password!");
                }

            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.planCheckQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM user_plans WHERE profile_id = ? ORDER BY id DESC LIMIT 1`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("No active membership plan");
                }

            } else {
                console.log(err);
                reject("No active membership plan");
            }
        });
    })
}


exports.planCountDesQO = async (json, remaining_contact_views, plan_id) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE user_plans SET remaining_contact_views = ? WHERE profile_id = ? AND plan_id = ?`;
        conn.query(qry, [remaining_contact_views, json.profile_id, plan_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                //reject("No Record found!");
            }
        });
    })
}
exports.insertContactViewQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {

        var qry = `INSERT INTO user_contact_view (profile_id, contact_profile_id, time) VALUES (?,?,?)`;
        conn.query(qry, [json.profile_id, json.contact_profile_id, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                //reject("No Record found!");
            }
        });
    })
}
exports.checkContactViewQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {

        var qry = `SELECT * FROM user_contact_view WHERE profile_id = ? AND contact_profile_id = ?`;
        conn.query(qry, [json.profile_id, json.contact_profile_id, dateTime], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(true);
                } else {
                    resolve(false);
                }
            } else {
                console.log(err);
                reject(false);
            }
        });
    })
}

exports.searchDashQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}


exports.searchDashQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name,
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id < ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?)  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            console.log();
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.thirtyPlusQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - 30));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.date_of_birth < ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.thirtyPlusQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - 30));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.profile_id < ? AND a.date_of_birth < ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, json.last_profile_id, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.divorceProfilesQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.marital_status = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, 'Divorced / तलाकशुदा', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.divorceProfilesQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.profile_id < ? AND a.marital_status = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, json.last_profile_id, 'Divorced / तलाकशुदा', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.disabilityProfilesQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.disability = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, 'Physical Disability / शारीरिक विकलांगता', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.disabilityProfilesQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.profile_id < ? AND a.disability = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, json.last_profile_id, 'Physical Disability / शारीरिक विकलांगता', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchQO = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;


        conn.query(qry, [json.profile_id, json.profile_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchQOP = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} a.profile_id < ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;

        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchStateQO = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status 
        FROM states AS s
        INNER JOIN cities as ci ON ci.state_id = s.id
        INNER JOIN matrimonial as a ON a.living_in_city_id = ci.id
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} s.id = ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;


        conn.query(qry, [json.profile_id, json.profile_id, json.state_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchStateQOP = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status 
        FROM states AS s
        INNER JOIN cities as ci ON ci.state_id = s.id
        INNER JOIN matrimonial as a ON a.living_in_city_id = ci.id
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} a.profile_id < ? AND s.id = ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;


        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, json.state_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchCountryQO = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM countries AS cn
        INNER JOIN states as s ON s.country_id = cn.id
        INNER JOIN cities as ci ON ci.state_id = s.id
        INNER JOIN matrimonial as a ON a.living_in_city_id = ci.id
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} cn.id = ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;

        conn.query(qry, [json.profile_id, json.profile_id, json.country_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.advanceSearchCountryQOP = async (json) => {

    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    var ageToo = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_to));
    const ageTo = date.format(new Date(ageToo), 'YYYY-MM-DD');
    console.log("ageTo", ageTo);

    var ageFromm = new Date(new Date(currentDate).setFullYear(new Date(currentDate).getFullYear() - json.age_from));
    const ageFrom = date.format(new Date(ageFromm), 'YYYY-MM-DD');
    console.log("ageFrom", ageFrom);

    return new Promise((resolve, reject) => {

        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM countries AS cn
        INNER JOIN states as s ON s.country_id = cn.id
        INNER JOIN cities as ci ON ci.state_id = s.id
        INNER JOIN matrimonial as a ON a.living_in_city_id = ci.id
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE ${json.query} a.profile_id < ? AND cn.id = ? AND a.gender = ? AND (a.date_of_birth BETWEEN ? AND ?) AND a.status = ? 
        ORDER BY a.profile_id DESC LIMIT 20`;


        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, json.country_id, json.gender, ageTo, ageFrom, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.updateTokenServiceQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET fcm_token = ? WHERE profile_id = ?`;
        conn.query(qry, [json.token, json.profile_id], (err, result) => {
            if (!err) {
                resolve(true);
            } else {
                console.log(err);
                reject(false);
            }
        });
    })
}
exports.companyContactsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM company_contacts`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject(false);
            }
        });
    })
}
exports.sendFeedbackQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO feedbacks (name, mobile_number, message, time) VALUES (?,?,?,?)`;
        conn.query(qry, [json.name, json.mobile, json.message, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject(false);
            }
        });
    })
}
exports.newProfilesGenderQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.gender = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.gender, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.newProfilesQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.newProfilesGenderQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id < ? AND a.gender = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, json.gender, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.newProfilesQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id < ? AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.last_profile_id, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.needPartnersQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.partner_preference != ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, 'null', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.needPartnersQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND  a.profile_id < ? AND a.partner_preference != ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, json.last_profile_id, 'null', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.widowProdilesQO = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.marital_status = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, 'Widowed / विधवा', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.widowProdilesQOP = async (json) => {
    const currentDate = date.format(new Date(), 'YYYY-MM-DD');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name, 
        IF(e.received_by_profile_id > 0, "true", "false") as like_status,
        IF(f.shortlist_profile_id > 0, "true", "false") as shortlist_status
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        LEFT JOIN likes as e ON (e.sent_by_profile_id = ? AND e.received_by_profile_id = a.profile_id)
        LEFT JOIN shortlists as f ON (f.profile_id = ? AND f.shortlist_profile_id  = a.profile_id)
        WHERE a.profile_id != ? AND a.profile_id < ? AND  a.marital_status = ?  AND a.status = ? ORDER BY a.profile_id DESC LIMIT 20`;
        conn.query(qry, [json.profile_id, json.profile_id, json.profile_id, json.last_profile_id, 'Widowed / विधवा', 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.getUserPassword = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT profile_id, first_name, last_name, mobile_number, password FROM matrimonial WHERE email = ?`;
        conn.query(qry, [json.email], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("Email not exist !");
                }

            } else {
                console.log(err);
                reject("Email not exist !");
            }
        });
    })
}
exports.getAllToken = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT fcm_token FROM matrimonial WHERE fcm_token != ''`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("not exist !");
            }
        });
    })
}

exports.getStateIdsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT id FROM states WHERE country_id = ?`;
        conn.query(qry, [json.country_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                //  reject("not exist !");
            }
        });
    })
}
exports.getCitiesIdsQO = async (ids) => {
    // console.log("IDS", ids);

    return new Promise((resolve, reject) => {
        var qry = `SELECT id FROM cities WHERE state_id IN (${ids})`;
        conn.query(qry, [], (err, result) => {
            console.log("result", result);
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("not exist !");
            }
        });
    })
}

exports.getUsersIdsQO = async (ids) => {
    // console.log("IDS", ids);

    return new Promise((resolve, reject) => {
        var qry = `SELECT profile_id FROM matrimonial WHERE living_in_city_id IN (${ids})`;
        conn.query(qry, [], (err, result) => {
            //  console.log("result", result);
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("not exist !");
            }
        });
    })
}



exports.getReportListQO = async (ids) => {
    // console.log("IDS", ids);

    return new Promise((resolve, reject) => {
        var qry = `SELECT id, name FROM profile_report_reason ORDER BY id DESC`;
        conn.query(qry, [], (err, result) => {
            //  console.log("result", result);
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("not exist !");
            }
        });
    })
}

exports.reportProfileServiceQO = async (json) => {
    // console.log("IDS", ids);
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO profile_report (reporter_id, profile_id, reason_id, created_at) VALUES (?,?,?,?); `;
        conn.query(qry, [json.profile_id, json.profile_report_id, json.reason_id, dateTime], (err, result) => {
            //  console.log("result", result);
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("not exist !");
            }
        });
    })
}

exports.initTranQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');

    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO payments (profile_id, plan_id, order_id, initiation_datetime, status) VALUES (?,?,?,?,?)`;
        conn.query(qry, [json.profile_id, json.plan_id, json.merchant_trans_id, dateTime, 'INITIATED'], (err, result) => {
            if (!err) {
                resolve({ merchant_trans_id: json.merchant_trans_id, p_id: result.insertId });
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}
exports.phonePeCallbackQO = async (transactionId, paymentType, status, merchantTransactionId, responseDataStrung) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `UPDATE payments SET payment_id = ? , payment_mode = ?, completion_datetime = ?, status = ?, trn_id = ? ,res_json  = ? WHERE order_id = ?;`;
        conn.query(qry, [transactionId, paymentType, dateTime, status, transactionId, responseDataStrung, merchantTransactionId], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.checkPaymentStatusQO = async (json) => {

    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM payments WHERE profile_id = ? AND order_id = ?;`;
        conn.query(qry, [json.profile_id, json.order_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getPaymentData = async (merchantTransactionId) => {

    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM payments WHERE order_id = ?;`;
        conn.query(qry, [merchantTransactionId], (err, result) => {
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
    
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    var order_id = uuid.v1()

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

exports.paymentHistoryQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM payments WHERE profile_id = ? ORDER BY p_id DESC`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getPlanDetailsAdmin = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM user_plans WHERE profile_id = ? ORDER BY id DESC LIMIT 1`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.planTranAdminQO = async (json) => {
    var order_id = uuid.v1()
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO payments (profile_id, plan_id, payment_id, order_id, payment_mode, initiation_datetime, completion_datetime, status, transaction_id) VALUES (?,?,?,?,?,?,?,?,?)`;
        conn.query(qry, [json.profile_id, json.plan_id, order_id, order_id, json.payment_mode, json.datetime, json.datetime, 'SUCCESS', json.transaction_id ], (err, result) => {
            if (!err) {
                resolve({ order_id: order_id, p_id: result.insertId, payment_id: order_id });
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}


exports.updateUserPlanAdminQO = async (json, planDetails, paymentDetails, remainingDate) => {
    console.log("json", json);
    console.log("planDetails", planDetails);

    let contactRemaining = 0;
    let daysRemaining = 0;
    if (remainingDate) {
        const endDate = new Date(remainingDate.end_date); // Assuming this is a valid date string
        const currentDate = new Date();

        // Calculate the time difference in milliseconds
        const timeDifference = endDate.getTime() - currentDate.getTime();

        // Convert the time difference to days
        daysRemaining = Math.ceil(timeDifference / (1000 * 60 * 60 * 24));

        if (daysRemaining <= 0) {
            daysRemaining = 0
        }
        contactRemaining = remainingDate.remaining_contact_views
    }

    contactRemaining = contactRemaining + planDetails.contacts

    var ourDate = new Date();
    var pastDate = ourDate.getDate() + planDetails.validity + daysRemaining;
    ourDate.setDate(pastDate);

    const dateTime2 = date.format(ourDate, 'YYYY-MM-DD');

    return new Promise((resolve, reject) => {
    
        var qry = `INSERT INTO user_plans (profile_id, payment_id , plan_id, end_date, remaining_contact_views, magazine_eligibility) VALUES (?,?,?,?,?,?)`;
        conn.query(qry, [json.profile_id, paymentDetails.payment_id, json.plan_id, dateTime2, contactRemaining, planDetails.magazine_eligibility], (err, result) => {
            if (!err) {
                resolve(result.insertId);
            } else {
                console.log(err);
                reject("Failed to update user plan!");
            }
        });
    })
}
exports.getSingleProfile = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.profile_id, a.first_name, a.last_name, a.height, a.profile_picture_name, a.status,
        b.name as city_name, c.name as state_name
        FROM matrimonial as a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        WHERE a.profile_id = ?;`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("profile_id not exist !");
                }

            } else {
                console.log(err);
                reject("Email not exist !");
            }
        });
    })
}