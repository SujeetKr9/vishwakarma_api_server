const registrationQO = require('../qo/registration.qo');
const utils = require('../utils');
const token = require('../auth/token_jwt')

const contactApiService = require('./contactApi.service');  // new file

exports.updateWhatsappDetailService = async (json, callback) => {
    
     // Fire and forget
    contactApiService.saveContactAsync(json.w_no).catch(err => console.error(err));  //new api call


    await registrationQO.insertWhatsappDetailsQO(json).then(result => {
        callback({ code: 200, msg: "Record submitted successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })

}

exports.getRegDataService = async (json, callback) => {

    let countriesData = [];
    let relation = [];
    let gotra = [];
    let subCasteData = [];

    await registrationQO.getCountryQO(json).then(result => {
        countriesData = result;
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })
    await registrationQO.getRelationQO(json).then(result2 => {
        relation = result2;
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })
    await registrationQO.getGotraQO(json).then(result3 => {
        gotra = result3;
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })
    await registrationQO.getSubCasteQO(json).then(resultSCaste => {
        subCasteData = resultSCaste;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    callback({
        code: 200, msg: "Success",
        countries: countriesData,
        relations: relation,
        gotras: gotra,
        subcastes: subCasteData,
    })
}

exports.getRegPIDataService = async (json, callback) => {

    let heightsData = [];
    let maritalStatus = [];
    let complexionsData = [];
    let dietData = [];
    let disabilityData = [];
    let bloodData = [];

    await registrationQO.getHeightsQO(json).then(resultHeights => {
        heightsData = resultHeights;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getMSQO(json).then(resultMS => {
        maritalStatus = resultMS;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getComplexionsQO(json).then(resultCom => {
        complexionsData = resultCom;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getDietsQO(json).then(resultD => {
        dietData = resultD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getDisabilityQO(json).then(resultDisab => {
        disabilityData = resultDisab;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getBloodQO(json).then(resultBlood => {
        bloodData = resultBlood;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    callback({
        code: 200, msg: "Success",
        heights: heightsData,
        marital: maritalStatus,
        complexions: complexionsData,
        diets: dietData,
        disabilities: disabilityData,
        blood: bloodData
    })
}

exports.getRegRIDataService = async (json, callback) => {

    let gotra = [];
    let subCasteData = [];
    let motherData = [];
    let zodiacsData = [];
    let manglikData = [];
    let nakshatraData = [];

    await registrationQO.getGotraQO(json).then(result3 => {
        gotra = result3;
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })

    await registrationQO.getSubCasteQO(json).then(resultSCaste => {
        subCasteData = resultSCaste;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getMotherTQO(json).then(resultMD => {
        motherData = resultMD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getZodiacQO(json).then(zodiacsD => {
        zodiacsData = zodiacsD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getManglikQO(json).then(resultMan => {
        manglikData = resultMan;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getNakshatraQO(json).then(resultN => { nakshatraData = resultN }).catch(err => { })

    callback({
        code: 200, msg: "Success",
        gotras: gotra,
        subcastes: subCasteData,
        mother_tongues: motherData,
        zodiacs: zodiacsData,
        manglik: manglikData,
        nakshatras: nakshatraData,
    })
}

exports.getRegEIDataService = async (json, callback) => {

    let educationData = [];
    let occData = [];
    let professionData = [];
    let annIncomeData = [];


    await registrationQO.getEducationQO(json).then(resultE => {
        educationData = resultE;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getOccupationQO(json).then(resultOD => {
        occData = resultOD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getProfessionQO(json).then(resultPro => {
        professionData = resultPro;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getAnnIncomeQO(json).then(resultInn => {
        annIncomeData = resultInn;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })


    callback({
        code: 200, msg: "Success",
        education: educationData,
        occupation: occData,
        profession: professionData,
        annual_incomes: annIncomeData
    })
}

exports.getRegFIDataService = async (json, callback) => {

    let gotra = [];
    let houseData = [];
    let carData = [];


    await registrationQO.getGotraQO(json).then(result3 => {
        gotra = result3;
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })

    await registrationQO.getHouseQO(json).then(resultH => {
        houseData = resultH;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getCarQO(json).then(resultC => {
        carData = resultC;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })


    callback({
        code: 200, msg: "Success",
        gotras: gotra,
        house: houseData,
        car: carData
    })
}

exports.getRegAllDataService = async (json, callback) => {

    let countriesData = [];
    let relation = [];
    let gotra = [];
    let heightsData = [];
    let maritalStatus = [];
    let complexionsData = [];
    let dietData = [];
    let disabilityData = [];
    let bloodData = [];
    let subCasteData = [];
    let motherData = [];
    let zodiacsData = [];
    let manglikData = [];
    let nakshatraData = [];
    let educationData = [];
    let occData = [];
    let professionData = [];
    let annIncomeData = [];
    let houseData = [];
    let carData = [];


    await registrationQO.getCountryQO(json).then(result => {
        countriesData = result;
    }).catch(err => {
    })
    await registrationQO.getRelationQO(json).then(result2 => {
        relation = result2;
    }).catch(err => {
    })
    await registrationQO.getGotraQO(json).then(result3 => {
        gotra = result3;
    }).catch(err => {
    })

    await registrationQO.getHeightsQO(json).then(resultHeights => {
        heightsData = resultHeights;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getMSQO(json).then(resultMS => {
        maritalStatus = resultMS;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getComplexionsQO(json).then(resultCom => {
        complexionsData = resultCom;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getDietsQO(json).then(resultD => {
        dietData = resultD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getDisabilityQO(json).then(resultDisab => {
        disabilityData = resultDisab;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getBloodQO(json).then(resultBlood => {
        bloodData = resultBlood;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getSubCasteQO(json).then(resultSCaste => {
        subCasteData = resultSCaste;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getMotherTQO(json).then(resultMD => {
        motherData = resultMD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    await registrationQO.getZodiacQO(json).then(zodiacsD => {
        zodiacsData = zodiacsD;
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await registrationQO.getManglikQO(json).then(resultMan => { manglikData = resultMan }).catch(err => { })

    await registrationQO.getNakshatraQO(json).then(resultN => { nakshatraData = resultN }).catch(err => { })

    await registrationQO.getEducationQO(json).then(resultE => { educationData = resultE }).catch(err => { })

    await registrationQO.getOccupationQO(json).then(resultOD => { occData = resultOD }).catch(err => { })

    await registrationQO.getProfessionQO(json).then(resultPro => { professionData = resultPro }).catch(err => { })

    await registrationQO.getAnnIncomeQO(json).then(resultInn => { annIncomeData = resultInn }).catch(err => { })

    await registrationQO.getHouseQO(json).then(resultH => { houseData = resultH }).catch(err => { })

    await registrationQO.getCarQO(json).then(resultC => { carData = resultC }).catch(err => { })

    callback({
        code: 200, msg: "Success",
        countries: countriesData,
        relations: relation,
        gotras: gotra,
        heights: heightsData,
        marital: maritalStatus,
        complexions: complexionsData,
        diets: dietData,
        disabilities: disabilityData,
        blood: bloodData,
        subcastes: subCasteData,
        mother_tongues: motherData,
        zodiacs: zodiacsData,
        manglik: manglikData,
        nakshatras: nakshatraData,
        education: educationData,
        occupation: occData,
        profession: professionData,
        annual_incomes: annIncomeData,
        house: houseData,
        car: carData
    })
}

exports.getStateService = async (json, callback) => {
    await registrationQO.getStateQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.getCityService = async (json, callback) => {
    await registrationQO.getCityQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.userRegService = async (json, callback) => {
    console.log("JSON", json);
    await registrationQO.checkEmailQO(json).then(async emailRes => {
        if (emailRes == "not_exist") {
            await registrationQO.checkMobileQO(json).then(async mobileRes => {
                if (mobileRes == "not_exist") {
                    await registrationQO.userRegQO(json).then(async userId => {
                        await registrationQO.insertImageQO(json, userId).then(async result => {
                            await registrationQO.updateUserImageQO(json, userId).then(result2 => {

                                const data = {
                                    profile_id: userId,
                                    email: json.email,
                                    password: json.password
                                }

                                token.createToken(data, (err, resultsToken) => {
                                    if (err) {
                                        console.log(err);
                                        callback({ code: 401, msg: "something went wrong !!" })
                                    } else {
                                        callback({ code: 200, msg: "success", profile_id: userId, token: resultsToken })
                                    }
                                });


                                var message = `Dear ${json.f_name} ${json.l_name}, 
Welcome to Vishwakarma Rishtey. Your profile is under verification process. 
You will be notified within one hour. 
To login into your account enter the given login details on the login page. 
Email : '${json.email}' 
Password : '${json.password}' 
Regards 
Vishwakarma Rishtey 
Download app now: https://play.google.com/store/apps/details?id=com.webratech.vishwakarmarishtey`;

                                var messageEmail = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Welcome to VishwakarmaRishtey.com</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f4;
            margin: 0;
            padding: 0;
            color: #333;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            background-color: #fff;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            overflow: hidden;
        }
        .header {
            background-color: #e91e63;
            color: #fff;
            padding: 20px;
            text-align: center;
        }
        .header h1 {
            margin: 0;
            font-size: 24px;
        }
        .content {
            padding: 20px;
        }
        .content p {
            font-size: 16px;
            line-height: 1.6;
        }
        .content a {
            color: #fff;
            text-decoration: none;
        }
        
        .contenta a {
            color: #000;
            text-decoration: none;
        }
        
        .footer {
            background-color: #f4f4f4;
            color: #777;
            padding: 20px;
            text-align: center;
            font-size: 14px;
        }
        .button {
            display: inline-block;
            padding: 10px 20px;
            margin: 10px 0;
            color: #000;
            background-color: #e91e63;
            border-radius: 4px;
            text-decoration: none;
        }
        .button:hover {
            background-color: #d81b60;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Welcome to VishwakarmaRishtey.com!</h1>
        </div>
        <div class="content">
            <p>Dear ${json.f_name} ${json.l_name},</p>
            <p>We are delighted to welcome you to VishwakarmaRishtey.com! Thank you for choosing us as your partner in finding your life partner.</p>
            <p>To login into your account, use the following credentials:</p>
            <p class="contenta"><strong>Email:</strong> '${json.email}' <br>
               <strong>Password:</strong> '${json.password}'</p>
            <p>Android users can download our app using the link below:<br>
               <a href="https://play.google.com/store/apps/details?id=com.webratech.vishwakarmarishtey" class="button">Download Android App</a></p>
            <p>iPhone users can visit our website:<br>
               <a href="https://www.vishwakarmarishtey.com/" class="button">Visit Website</a></p>
            <p>1. Send 'Hiii' on WhatsApp to +91-7415229941 to check daily 5 biodata on the Vishwakarma Rishtey Group.</p>
            <p>2. To get daily new biodata, join our WhatsApp community using the link below:<br>
               <a href="https://chat.whatsapp.com/CxlFC3pAdq62SeSh8q8d6g" class="button">Join WhatsApp Community</a></p>
            <p>3. To get monthly magazine updates, join our Facebook page:<br>
               <a href="https://www.facebook.com/groups/vishwakarmasamajrishtey" class="button">Join Facebook Page</a></p>
            <p>Warmest regards,</p>
            <p>The Vishwakarma Samaj Rishtey Team [ 2024 ]<br></p>
            <p>
               200+ Registered Marriages, 1200+ Both Sided Informed Successful Marriages, 1800+ Marriage Help Done.
            </p>
            <p>
               Customer Care Number For Complaint & Feedback - +91-7415229941 ( 10.30 AM - 6.00 PM )
            </p>
        </div>
        <div class="footer">
            &copy; 2024 VishwakarmaRishtey.com. All Rights Reserved.
        </div>
    </div>
</body>
</html>
`;

                                var messageEmailAdmin = `<p>
                                New Profile Created !<br>
                                ${json.f_name} ${json.l_name}<br>
                                VR-${json.userId}<br>
                                </p>`;


                                utils.sendSMS(json.mobile, message, (result) => { })
                                utils.sendEmail(json.email, "Vishwakarma Rishtey", messageEmail, (result) => { })
                                utils.sendEmail('vishwakarmarishtey@gmail.com', "Vishwakarma Rishtey", messageEmailAdmin, (result) => { })

                            }).catch(err => {
                                callback({ code: 500, msg: err })
                            })
                        }).catch(err => {
                            callback({ code: 500, msg: err })
                        })
                    }).catch(err => {
                        callback({ code: 500, msg: err })
                    })

                } else {
                    callback({ code: 500, msg: "Mobile number already exist" })
                }
            }).catch(err => {
                //  callback({ code: 500, msg: err })
            })
        } else {
            callback({ code: 500, msg: "Email already exist" })
        }

    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
}

exports.piUpdateService = async (json, callback) => {
    await registrationQO.piUpdateQO(json).then(result => {
        callback({ code: 200, msg: "Personal information updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.riUpdateService = async (json, callback) => {
    await registrationQO.riUpdateQO(json).then(result => {
        callback({ code: 200, msg: "Religious information updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.ciUpdateService = async (json, callback) => {
    await registrationQO.ciUpdateQO(json).then(result => {
        callback({ code: 200, msg: "Contact information updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.eiUpdateService = async (json, callback) => {
    await registrationQO.eiUpdateQO(json).then(result => {
        callback({ code: 200, msg: "Education information updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.fiUpdateService = async (json, callback) => {
    await registrationQO.fiUpdateQO(json).then(result => {
        callback({ code: 200, msg: "Family information updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.partnerPreService = async (json, callback) => {
    await registrationQO.partnerPreQO(json).then(result => {
        callback({ code: 200, msg: "Partner preference updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
