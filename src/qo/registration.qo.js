var conn = require('../config/db');
var md5 = require('md5');
const date = require('date-and-time');

exports.insertWhatsappDetailsQO = async (json) => {
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO unregistered_users (name, whatsapp_number ,joined_at) VALUES (?,?,?)`;
        conn.query(qry, [json.name, json.w_no, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to submit record !");
            }
        });
    })
}

exports.getCountryQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM countries`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}
exports.getRelationQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM relations ORDER BY name DESC`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}
exports.getGotraQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM gotras`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}
exports.getStateQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM states WHERE country_id = ?`;
        conn.query(qry, [json.country_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}
exports.getCityQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM cities WHERE state_id = ?`;
        conn.query(qry, [json.state_id], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

/* exports.userRegQO = async (json) => {
    console.log("JSON", json);
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO matrimonial (first_name, last_name, gender, profile_picture_name, living_in_city_id , profile_created_by , date_of_birth , gotra ,email , mobile_number_country_code, mobile_number, password, is_agreement_accepted, last_login_datetime, last_access_datetime, account_creation_datetime, fcm_token, status , previous_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
        conn.query(qry, [json.f_name, json.l_name, json.gender, json.image, json.city_id, json.profile_by, json.dob, json.gotra, json.email, json.country_code, json.mobile, json.password, 'Yes', dateTime, dateTime, dateTime, json.fcm_token, 'NEW', ""], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to insert data !");
            }
        });
    })
} */

//  GOTRA 

exports.userRegQO = async (json) => {
    console.log("JSON", json);
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO matrimonial (first_name, last_name, gender, living_in_city_id , profile_created_by , date_of_birth , gotra ,email , mobile_number_country_code, mobile_number, password, is_agreement_accepted, last_login_datetime, last_access_datetime, account_creation_datetime, fcm_token, status , previous_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
        conn.query(qry, [json.f_name, json.l_name, json.gender, json.city_id, json.profile_by, json.dob, json.gotra, json.email, json.country_code, json.mobile, json.password, 'Yes', dateTime, dateTime, dateTime, json.fcm_token, 'NEW', ""], (err, result) => {
            if (!err) {
                resolve(result.insertId);
            } else {
                console.log(err);
                reject("Failed to insert data !");
            }
        });
    })
}


//  SUBCASTE

// exports.userRegQO = async (json) => {
//     console.log("JSON", json);
//     const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
//     return new Promise((resolve, reject) => {
//         var qry = `INSERT INTO matrimonial (first_name, last_name, gender, living_in_city_id , profile_created_by , date_of_birth , subcaste ,email , mobile_number_country_code, mobile_number, password, is_agreement_accepted, last_login_datetime, last_access_datetime, account_creation_datetime, fcm_token, status , previous_status) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`;
//         conn.query(qry, [json.f_name, json.l_name, json.gender, json.city_id, json.profile_by, json.dob, json.subcaste, json.email, json.country_code, json.mobile, json.password, 'Yes', dateTime, dateTime, dateTime, json.fcm_token, 'NEW', ""], (err, result) => {
//             if (!err) {
//                 resolve(result.insertId);
//             } else {
//                 console.log(err);
//                 reject("Failed to insert data !");
//             }
//         });
//     })
// }


exports.insertImageQO = async (json, userId) => {
    console.log("JSON", json);
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `INSERT INTO images (profile_id, name, time) VALUES (?,?,?)`;
        conn.query(qry, [userId, json.image, dateTime], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to insert image data !");
            }
        });
    })
}
exports.updateUserImageQO = async (json, userId) => {
    console.log("JSON", json);
    const dateTime = date.format(new Date(), 'YYYY-MM-DD HH:mm:ss');
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET profile_picture_name = ? WHERE profile_id = ?`;
        conn.query(qry, [json.image, userId], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to insert image data !");
            }
        });
    })
}
exports.checkEmailQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT email FROM matrimonial WHERE email = ?`;
        conn.query(qry, [json.email], (err, result) => {
            console.log("result", result);
            if (!err) {
                if (result.length >= 1) {
                    resolve("exist");
                } else {
                    resolve("not_exist");
                }
            } else {
                console.log(err);
                resolve("not_exist");
            }
        });
    })
}

exports.checkMobileQO = async (json) => {
    console.log("hkjlk");
    return new Promise((resolve, reject) => {
        var qry = `SELECT mobile_number FROM matrimonial WHERE mobile_number = ?`;
        conn.query(qry, [json.mobile], (err, result) => {
            console.log("result2", result);
            if (!err) {
                if (result.length >= 1) {
                    resolve("exist");
                } else {
                    resolve("not_exist");
                }
            } else {
                console.log(err);
                resolve("not_exist");
            }
        });
    })
}

exports.getHeightsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM heights ORDER BY id ASC`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getMSQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM marital_status`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getComplexionsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM complexions`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}


exports.getDietsQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM diets`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getDisabilityQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM disabilities`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getBloodQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM blood_groups`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.piUpdateQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET marital_status = ?, complexion = ?, height  = ?,\
        weight = ?, disability = ?, blood_group = ?, dietary_habit = ? WHERE profile_id = ?`;
        conn.query(qry, [json.marital_status, json.complexion, json.height, json.weight,
        json.disability, json.blood_group, json.diet, json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}

exports.getSubCasteQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM subcastes`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getMotherTQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM mother_tongues`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getZodiacQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM zodiacs`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getManglikQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM manglik_status`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getNakshatraQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM nakshatras`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}




exports.riUpdateQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET mother_tongue = ?, time_of_birth = ?, place_of_birth = ?,
        subcaste = ?, nakshatra = ?, zodiac = ?, manglik_status = ? WHERE profile_id = ?`;
        conn.query(qry, [json.mother_tongue, json.time_of_birth, json.place_of_birth, json.subcaste,
        json.nakshatra, json.zodiac, json.manglik_status, json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}


exports.ciUpdateQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET present_address = ?, permanent_address = ?, 
        fathers_contact_number = ?, whatsapp_number = ? WHERE profile_id = ?`;
        conn.query(qry, [json.present_address, json.permanent_address, json.fathers_contact_number, json.whatsapp_number, json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}


exports.getEducationQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM educations`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getOccupationQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM occupations`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getProfessionQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM professions`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.getAnnIncomeQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM annual_incomes order by id ASC`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.eiUpdateQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET education = ?, educational_detail = ?, occupation = ?,
        profession = ?, occupation_detail = ?, annual_income = ? WHERE profile_id = ?`;
        conn.query(qry, [json.education, json.educational_detail, json.occupation, json.profession,
        json.occupation_detail, json.annual_income, json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}


exports.getHouseQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM house`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}


exports.getCarQO = async (json) => {
    return new Promise((resolve, reject) => {
        var qry = `SELECT * FROM car`;
        conn.query(qry, [], (err, result) => {
            if (!err) {
                resolve(result);
            } else {
                console.log(err);
                reject("Failed to get data !");
            }
        });
    })
}

exports.fiUpdateQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET fathers_name = ?, fathers_occupation = ?, mothers_name = ?,
        mothers_occupation = ?, married_brothers = ?, unmarried_brothers = ?,
        married_sisters = ?, unmarried_sisters = ?,
        maternal_uncles_name = ?, maternal_uncles_gotra  = ?,
        has_house  = ?, has_car   = ?
        WHERE profile_id = ?`;
        conn.query(qry, [json.fathers_name, json.fathers_occupation, json.mothers_name, json.mothers_occupation,
        json.married_brothers, json.unmarried_brothers,
        json.married_sisters, json.unmarried_sisters,
        json.maternal_uncles_name, json.maternal_uncles_gotra,
        json.has_house, json.has_car,
        json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}

exports.partnerPreQO = async (json) => {
    console.log(json);
    return new Promise((resolve, reject) => {
        var qry = `UPDATE matrimonial SET partner_preference  = ?
        WHERE profile_id = ?`;
        conn.query(qry, [json.partner_preference, json.profile_id], (err, result) => {
            if (!err) {
                if (result.affectedRows >= 1) {
                    resolve(result);
                } else {
                    reject("Failed to update data !");
                }
            } else {
                console.log(err);
                reject("Failed to update data !");
            }
        });
    })
}
