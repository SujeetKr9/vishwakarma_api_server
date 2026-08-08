var conn = require('../config/db');
var md5 = require('md5');
let matrimonialStar = require('../utils').matrimonial;
let matrimonialStar2 = require('../utils').matrimonial2;    


const date = require('date-and-time');

exports.getNewProfilesQO = async (json) => {
    // const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');


    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.status = ? ORDER BY profile_id DESC LIMIT 10`;
        conn.query(qry, ['ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getNewProfilesQO2 = async (gender) => {

    var newGender = "";
    if (gender == "Male / लड़का") {
        newGender = "Female / लड़की";
    } else if (gender == "Female / लड़की") {
        newGender = "Male / लड़का";
    }

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.gender = ? AND a.status = ? ORDER BY profile_id DESC LIMIT 10`;
        conn.query(qry, [newGender, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getNewProfilesQO3 = async (gender, stateName) => {

    var newGender = "";
    if (gender == "Male / लड़का") {
        newGender = "Female / लड़की";
    } else if (gender == "Female / लड़की") {
        newGender = "Male / लड़का";
    }

    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.name as state_name, d.name as country_name FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.gender = ? AND c.name = ? AND a.status = ? ORDER BY profile_id DESC LIMIT 10`;
        conn.query(qry, [newGender, stateName, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.getResentViewedProfilesQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id,
        c.name as state_name, d.id as country_id, d.name as country_name FROM views as l
        LEFT JOIN matrimonial as a ON a.profile_id = l.viewer_profile_id     
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE l.viewed_profile_id = ? AND a.status = ? ORDER BY l.time DESC LIMIT 10`;

        conn.query(qry, [json.profile_id, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}

exports.profileDetailsQO2 = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar2}, a.status, b.name as city_name, c.id as state_id, c.name as state_name, d.id as country_id, d.name as country_name 
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.profile_id = ?`;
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

exports.profileContactDetails = async (profile_id) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.present_address, a.permanent_address, a.fathers_contact_number, a.email, a.mobile_number_country_code, a.mobile_number, a.whatsapp_number FROM matrimonial AS a
        WHERE a.profile_id = ?`;
        conn.query(qry, [profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}


exports.profileDetailsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id, c.name as state_name, d.id as country_id, d.name as country_name 
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.profile_id = ? AND a.status = ?`;
        conn.query(qry, [json.profile_id, 'ACTIVE'], (err, result) => {
            // console.log("SSSSSSSSSS", result);
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                // reject("No Record found!");
            }
        });
    })
}
exports.profileCountQO = async (json) => {
    // const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT COUNT(id) as image_count FROM images
        WHERE profile_id = ?`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                // reject("No Record found!");
            }
        });
    })
}

exports.profileInterestQO = async (json) => {
    // const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM likes WHERE sent_by_profile_id = ? AND received_by_profile_id = ?`;
        conn.query(qry, [json.user_id, json.profile_id], (err, result) => {
            //  console.log("RESULLT", result);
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

exports.profileShotlistQO = async (json) => {
    // const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM shortlists WHERE profile_id = ? AND shortlist_profile_id = ?`;
        conn.query(qry, [json.user_id, json.profile_id], (err, result) => {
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

exports.profileUpdateQO = async (json, image) => {

    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET profile_picture_name = ?
        WHERE profile_id = ?`;
        conn.query(qry, [image, json.profile_id], (err, result) => {
            //   console.log("result", result);
            if (!err) {
                resolve(true);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}

exports.deleteOldProfileImageQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `DELETE FROM images WHERE name = ?`;
        conn.query(qry, [json.old_image_name], (err, result) => {
            if (!err) {
                resolve(true);
            } else {
                console.log(err);
                reject("No Record found!");
            }
        });
    })
}


exports.insertImageQO = async (json, image) => {

    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO images (profile_id, name, time) VALUES (?,?,?)`;
        conn.query(qry, [json.profile_id, image, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to insert image data !");
            }
        });
    })
}

exports.updatePIQO = async (json, image) => {

    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET first_name = ?, last_name = ?, gender = ?, marital_status = ?, 
        complexion = ?, height = ?, weight = ?, living_in_city_id = ?, town = ?, disability = ?, profile_created_by = ?,
        blood_group = ?, dietary_habit = ? WHERE profile_id = ?`;
        conn.query(qry, [json.first_name, json.last_name, json.gender, json.marital_status,
        json.complexion, json.height, json.weight, json.living_in_city_id, json.town,
        json.disability, json.profile_created_by, json.blood_group, json.dietary_habit, json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}

exports.updateCIQO = async (json, image) => {

    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET present_address = ?, permanent_address = ?, fathers_contact_number = ?,
          whatsapp_number = ? WHERE profile_id = ?`;
        conn.query(qry, [json.present_address, json.permanent_address, json.fathers_contact_number,
        json.whatsapp_number,
        json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}
exports.updateRIQO = async (json, image) => {

    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET mother_tongue = ?, date_of_birth  = ?, time_of_birth = ?,
        place_of_birth = ?, subcaste = ?, gotra = ?, nakshatra = ?, zodiac = ?, manglik_status = ? WHERE profile_id = ?`;
        conn.query(qry, [json.mother_tongue, json.date_of_birth, json.time_of_birth,
        json.place_of_birth, json.subcaste, json.gotra, json.nakshatra, json.zodiac, json.manglik_status,
        json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}
exports.updateMYQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET about_myself = ? WHERE profile_id = ?`;
        conn.query(qry, [json.about_myself, json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}
exports.loginQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, a.mobile_number, b.name as city_name, c.id as state_id, c.name as state_name,
        d.id as country_id, d.name as country_name FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.email = ? AND password = ?`;
        conn.query(qry, [json.email, json.password], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("Invalid login credentials !");
                }

            } else {
                console.log(err);
                reject("Failed to login !");
            }
        });
    })
}
exports.getGalleryQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM images WHERE profile_id = ? ORDER BY id DESC`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to insert image data !");
            }
        });
    })
}
exports.removePictureQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `DELETE FROM images WHERE profile_id = ? AND name = ?`;
        conn.query(qry, [json.profile_id, json.image_name], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to remove data !");
            }
        });
    })
}
exports.getUserProfileQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT profile_picture_name FROM matrimonial WHERE profile_id = ?`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.sendInterestQO = async (json, image) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO likes (sent_by_profile_id , received_by_profile_id, time ) VALUES (?,?,?)`;
        conn.query(qry, [json.sent_by_profile_id, json.received_by_profile_id, dateTime], (err, result) => {
            if (!err) {
                resolve(true);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}

exports.sendShortlistQO = async (json, image) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO shortlists (profile_id, shortlist_profile_id, time ) VALUES (?,?,?)`;
        conn.query(qry, [json.profile_id, json.shortlist_profile_id, dateTime], (err, result) => {
            if (!err) {
                resolve(true);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.cancelShortlistQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `DELETE FROM shortlists WHERE profile_id = ? AND shortlist_profile_id = ?`;
        conn.query(qry, [json.profile_id, json.shortlist_profile_id], (err, result) => {
            console.log(result);
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(true);
                } else {
                    reject("Failed  !");
                }

            } else {
                console.log(err);

            }
        });
    })
}
exports.sProfilesQO = async (json, image) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id,
        c.name as state_name, d.id as country_id, d.name as country_name FROM shortlists as l
        LEFT JOIN matrimonial as a ON a.profile_id = l.shortlist_profile_id 
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE l.profile_id  = ? ORDER BY l.time DESC`;

        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.lProfilesQO = async (json, image) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT l.status as like_status, a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id,
        c.name as state_name, d.id as country_id, d.name as country_name FROM likes as l
        LEFT JOIN matrimonial as a ON a.profile_id = l.received_by_profile_id  
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE l.sent_by_profile_id  = ? ORDER BY l.time DESC LIMIT 100`;

        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.lrProfilesQO = async (json, image) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT l.status as like_status, a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id,
        c.name as state_name, d.id as country_id, d.name as country_name FROM likes as l
        LEFT JOIN matrimonial as a ON a.profile_id = l.sent_by_profile_id   
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE l.received_by_profile_id  = ? ORDER BY l.time DESC LIMIT 100`;

        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.likeCancelQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `DELETE FROM likes WHERE sent_by_profile_id = ? AND received_by_profile_id = ?`;
        conn.query(qry, [json.sent_by_profile_id, json.received_by_profile_id], (err, result) => {
            //console.log("RESULT", result);
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(true);
                } else {
                    reject("Failed  !");
                }
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.likeDeclineQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE likes SET status = ? WHERE sent_by_profile_id = ? AND received_by_profile_id = ?`;
        conn.query(qry, ['Declined', json.sent_by_profile_id, json.received_by_profile_id], (err, result) => {
            //console.log("RESULT", result);
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(true);
                } else {
                    reject("Failed  !");
                }
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.likeAcceptQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `UPDATE likes SET status = ? WHERE sent_by_profile_id = ? AND received_by_profile_id = ?`;
        conn.query(qry, ['Accepted', json.sent_by_profile_id, json.received_by_profile_id], (err, result) => {
            //console.log("RESULT", result);
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(true);
                } else {
                    reject("Failed  !");
                }
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}

exports.profileViewQO = async (json) => {

    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM views WHERE viewer_profile_id = ? AND viewed_profile_id = ?`;
        conn.query(qry, [json.viewer_profile_id, json.viewed_profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(true)
                } else {
                    resolve(false)
                }
            } else {
                console.log(err);
                //reject("Failed  !");
            }
        });
    })
}


exports.profileViewInsertQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO views (viewer_profile_id, viewed_profile_id, time) VALUES (?,?,?)`;
        conn.query(qry, [json.viewer_profile_id, json.viewed_profile_id, dateTime], (err, result) => {
            if (!err) {
                resolve(true)
            } else {
                console.log(err);
                //reject("Failed  !");
            }
        });
    })
}
exports.viewProfilesQO = async (json, image) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id,
        c.name as state_name, d.id as country_id, d.name as country_name FROM views as l
        LEFT JOIN matrimonial as a ON a.profile_id = l.viewer_profile_id     
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE l.viewed_profile_id = ?  AND a.status = ? ORDER BY l.time DESC LIMIT 100`;

        conn.query(qry, [json.profile_id, 'ACTIVE'], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed  !");
            }
        });
    })
}
exports.contactViewQO = async (json) => {
    // const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM user_contact_view WHERE profile_id = ? AND contact_profile_id = ?`;
        conn.query(qry, [json.user_id, json.profile_id], (err, result) => {
            console.log("RESULLT", result);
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
exports.planCheckQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM user_plans WHERE profile_id = ? ORDER BY id DESC LIMIT 1`;
        conn.query(qry, [json.user_id], (err, result) => {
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
exports.planCheckQO2 = async (id) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM user_plans WHERE profile_id = ? ORDER BY id DESC LIMIT 1`;
        conn.query(qry, [id], (err, result) => {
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

exports.getProfileTokenQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT b.first_name, a.fcm_token, b.status, b.fcm_token as send_fcm_token FROM matrimonial AS a
        LEFT JOIN matrimonial AS b ON b.profile_id = ?
        WHERE a.profile_id = ?`;

        conn.query(qry, [json.name_id, json.profile_id], (err, result) => {
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                //reject("Failed  !");
            }
        });
    })
}

exports.successStoryYearQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT DISTINCT year(marriage_date) as year FROM success_stories ORDER BY year DESC`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result);
                } else {
                    reject("No profiles");
                }

            } else {
                console.log(err);
                reject("No profiles");
            }
        });
    })
}

exports.successStoryQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM success_stories ORDER BY id DESC`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result);
                } else {
                    reject("No profiles");
                }

            } else {
                console.log(err);
                reject("No profiles");
            }
        });
    })
}
exports.updateLastLogin = async (profile_id) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET last_login_datetime = ? WHERE profile_id = ?`;
        conn.query(qry, [dateTime, profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result);
                } else {
                    reject("No profiles");
                }

            } else {
                console.log(err);
                reject("No profiles");
            }
        });
    })
}

exports.getSliderListQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM home_slider ORDER BY numbering ASC;`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result);
                } else {
                    reject("No profiles");
                }

            } else {
                console.log(err);
                reject("No profiles");
            }
        });
    })
}
exports.profileDetailsNotiQO = async (sent_by_profile_id) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT a.${matrimonialStar}, a.status, b.name as city_name, c.id as state_id, c.name as state_name, d.id as country_id, d.name as country_name 
        FROM matrimonial AS a
        LEFT JOIN cities as b ON b.id = a.living_in_city_id
        LEFT JOIN states as c ON c.id = b.state_id
        LEFT JOIN countries as d ON d.id = c.country_id
        WHERE a.profile_id = ? AND a.status = ?`;
        conn.query(qry, [sent_by_profile_id, 'ACTIVE'], (err, result) => {
            // console.log("SSSSSSSSSS", result);
            if (!err) {
                resolve(result[0]);
            } else {
                console.log(err);
                // reject("No Record found!");
            }
        });
    })
}
exports.getProfileViewCountQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT COUNT(DISTINCT viewer_profile_id) AS unique_viewers FROM views WHERE viewed_profile_id = ?;
`;
        conn.query(qry, [json.profile_id], (err, result) => {
            if (!err) {
                if (result.length >= 1) {
                    resolve(result[0]);
                } else {
                    reject("No profiles");
                }

            } else {
                console.log(err);
                reject("No profiles");
            }
        });
    })
}