var conn = require('./config/db');
//const admin = require('./firebase');
const firebase = require("firebase-admin");
const serviceAccount = require('./vishwakarma-46b10-firebase-adminsdk-zcqch-675f531715.json');
const nodemailer = require("nodemailer");
const request = require('request')


const admin = require('firebase-admin');

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
    });
}

const sendNotification = (firebaseToken, title, body, type, callback) => {
    console.log("sendNotification");

    const message = {
        token: firebaseToken,
        data: {
            title: title,
            body: body,
            type: type
        },
        android: {
            priority: "high",
        },
        apns: {
            headers: {
                'apns-priority': '10',
            },
        }
    };

    admin.messaging().send(message)
        .then(response => {
            console.log("Firebase Success", response);
            callback(true);
        })
        .catch(error => {
            console.error("Firebase error", error);
            callback(false);
        });
};

const sendNotificationSingle = (firebaseToken, title, body, type, image, callback) => {
    console.log("sendNotification");

    const message = {
        token: firebaseToken,
        data: {
            title: title,
            body: body,
            type: type,
            image : image
        },
        android: {
            priority: "high",
        },
        apns: {
            headers: {
                'apns-priority': '10',
            },
        }
    };

    admin.messaging().send(message)
        .then(response => {
            console.log("Firebase Success", response);
            callback(true);
        })
        .catch(error => {
            console.error("Firebase error", error);
            callback(false);
        });
};

var sendEmail = async (emailId, subject, message, callback) => {
    console.log("sendEmail", emailId);

    let testAccount = await nodemailer.createTestAccount();

    let transporter = nodemailer.createTransport({
        host: "vishwakarmarishtey.com",
        port: 465,
        secure: true, // true for 465, false for other ports
        auth: {
            user: 'info@vishwakarmarishtey.com', // generated ethereal user
            pass: 'Vishwakarma@9876#$', // generated ethereal password
        },
    });

    // send mail with defined transport object
    let info = await transporter.sendMail({
        from: '"Vishwakarma Rishtey " <info@vishwakarmarishtey.com>', // sender address
        to: emailId, // list of receivers
        subject: subject, // Subject line
        //  text: "Hello world?", // plain text body
        html: message, // html body
    });

    console.log("Message sent: %s", info.messageId);
    // Message sent: <b658f8ca-6296-ccf4-8306-87d57a0b4321@example.com>

    // Preview only available when sending through an Ethereal account
    console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
    // Preview URL: https://ethereal.email/message/WaQKMgKddxQDoou...


    callback(true)
}

var sendSMS = (mobile, message, callback) => {
    console.log("sendSMS");
    // 0864f1b3-3c79-4598-b031-2c817392d06d
    request.get({
        url: `http://bulksms.webratech.com/sendSMS?username=webratechhp&message=${message}&sendername=WEBRAT&smstype=TRANS&numbers=${mobile}&apikey=4bf14e5d-f085-4b25-be8a-33eabce8d221`,

    }, function (error, response, body) {
        if (!error) {
            const info = JSON.parse(body);
            console.log("SMS", info);
        } else {
            console.log("SMS", error);
        }
    })
    callback(true)
}

var sendNotificationOld = (firebaseToken, title, body, type, callback) => {
    console.log("sendNotification");

    if (!firebase.apps.length) {
        firebase.initializeApp({
            credential: firebase.credential.cert(serviceAccount),
            // databaseURL: "https://telirishtey-6aa0a.firebaseio.com"
        });
    }

    const payload = {
        /* notification: {
            title: 'Notification Title',
            body: "body",
        }, */

        data: {  //you can send only notification or only data(or include both)
            title: title,
            body: body,
            type: type
        }
    };

    const options = {
        priority: 'high',
        timeToLive: 60 * 60 * 24, // 1 day
    };


    firebase.messaging().sendToDevice(firebaseToken, payload, options)
        .then(response => {
            console.log("Firebase Sucess", response.results);
            callback(true)

        })
        .catch(error => {
            console.log("Firebase error", error);
            callback(false)
        });

}

var sendNotificationAll = (title, body, type, image,  callback) => {
    console.log("sendNotification");

    if (!firebase.apps.length) {
        firebase.initializeApp({
            credential: firebase.credential.cert(serviceAccount),
            //   databaseURL: "https://telirishtey-6aa0a.firebaseio.com"
        });
    }

    const payload = {
        /* notification: {
            title: 'Notification Title',
            body: "body",
        }, */

        data: {  //you can send only notification or only data(or include both)
            title: title,
            body: body,
            type: type,
            image : image
        },
        topic: 'all'
    };

    const options = {
        priority: 'high',
        timeToLive: 60 * 60 * 24, // 1 day
    };

    firebase.messaging().send(payload)
        .then(response => {
            console.log("Firebase Sucess", response.results);
            callback(true)

        })
        .catch(error => {
            console.log("Firebase error", error);
            callback(false)
        });

}

var sendNotificationSingleOld = (token, title, body, type, image, callback) => {
    console.log("sendNotificationSingle", token);

    // Firebase Cloud Messaging (FCM) Server Key
    const serverKey = 'AAAArVFugS4:APA91bEOEMo0KlPa4HzkKw0CgrlUNJx2TN3ml5SsYwVS-JwQOHDvI5YT62yRsRxGSDfof3R2rtDQn1RE2lBGkGLcMoba3omN4pipBEBDgv2Hhq661eaB3ELaYOWIvSLJ_vQ6MiHDIEjj';

    // FCM Endpoint URL
    const fcmUrl = 'https://fcm.googleapis.com/fcm/send';

    // Notification Payload
    const notificationPayload = {
        "registration_ids": [token],
        notification: {
            title: title,
            body: body,
            type: type,
            image: image,
        },
        data: {  //you can send only notification or only data(or include both)
            title: title,
            body: body,
            type: type,
            image: image
        },
    };
    // Set Headers
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `key = ${serverKey}`,
    };
    // Send the Notification
    request.post(
        {
            url: fcmUrl,
            headers: headers,
            json: notificationPayload,
        },
        (error, response, body) => {
            if (error) {
                console.error('Error sending notification:', error);
            } else {
                console.log('Notification sent successfully:', body);
            }
        }
    );

    callback(true);
}

var sendProfileNotificationAll = (title, body, type, image, profile_id, callback) => {
    console.log("sendNotification");

    if (!firebase.apps.length) {
        firebase.initializeApp({
            credential: firebase.credential.cert(serviceAccount),
            //  databaseURL: "https://gahoisathi-8b14e.firebaseio.com"
        });
    }

    const payload = {
        /* notification: {
            title: 'Notification Title',
            body: "body",
        }, */

        data: {  //you can send only notification or only data(or include both)
            title: title,
            body: body,
            type: type,
            image: image,
            profile_id: profile_id
        },
        topic: 'all'
    };

    const options = {
        priority: 'high',
        timeToLive: 60 * 60 * 24, // 1 day
    };

    firebase.messaging().send(payload)
        .then(response => {
            console.log("Firebase Sucess", response.results);
            callback(true)

        })
        .catch(error => {
            console.log("Firebase error", error);
            callback(false)
        });

}

const sendNotificationSingle2 = (
    firebaseToken,
    title,
    body,
    type,
    image,
    profile_id,
    callback
) => {

    if (!firebaseToken) {
        console.error("Invalid firebase token");
        return callback(false);
    }

    const message = {
        token: firebaseToken,
        data: {
            title: String(title ?? ""),
            body: String(body ?? ""),
            type: String(type ?? ""),
            image: String(image ?? ""),
            profile_id : String(profile_id ?? "")
        },
        android: {
            priority: "high",
        },
        apns: {
            headers: {
                "apns-priority": "10",
            },
        },
    };

    admin.messaging().send(message)
        .then(response => {
            console.log("Firebase Success:", response);
            callback(true);
        })
        .catch(error => {
            console.error("Firebase Error:", error.message);
            callback(false);
        });
};


const matrimonial = `
profile_id, 
first_name, 
last_name, 
gender, 
profile_picture_name, 
mother_tongue, 
marital_status, 
complexion, 
height, 
weight, 
living_in_city_id, 
town, 
disability, 
profile_created_by, 
blood_group, 
dietary_habit, 
about_myself, 
date_of_birth, 
time_of_birth, 
place_of_birth, 
subcaste, 
gotra, 
nakshatra, 
zodiac, 
manglik_status, 
education, 
educational_detail, 
occupation, 
profession, 
occupation_detail, 
annual_income, 
fathers_name, 
fathers_occupation, 
mothers_name, 
mothers_occupation, 
married_brothers, 
unmarried_brothers, 
married_sisters, 
unmarried_sisters, 
maternal_uncles_name, 
maternal_uncles_gotra, 
has_house, 
has_car, 
partner_preference, 
mobile_number_country_code,
is_agreement_accepted,
last_login_datetime,
last_access_datetime,
account_creation_datetime`;

const matrimonial2 = `
profile_id, 
first_name, 
last_name, 
gender, 
profile_picture_name, 
mother_tongue, 
marital_status, 
complexion, 
height, 
weight, 
living_in_city_id, 
town, 
disability, 
profile_created_by, 
blood_group, 
dietary_habit, 
present_address, 
permanent_address, 
about_myself, 
date_of_birth, 
time_of_birth, 
place_of_birth, 
subcaste, 
gotra, 
nakshatra, 
zodiac, 
manglik_status, 
education, 
educational_detail, 
occupation, 
profession, 
occupation_detail, 
annual_income, 
fathers_name, 
fathers_occupation, 
fathers_contact_number, 
mothers_name, 
mothers_occupation, 
married_brothers, 
unmarried_brothers, 
married_sisters, 
unmarried_sisters, 
maternal_uncles_name, 
maternal_uncles_gotra, 
has_house, has_car, 
partner_preference, 
email, 
mobile_number_country_code, 
mobile_number, 
whatsapp_number, 
is_agreement_accepted, 
last_login_datetime, 
last_access_datetime, 
account_creation_datetime, 
previous_status`;

module.exports = {
    sendNotification,
    sendNotificationSingle,
    sendSMS,
    sendEmail,
    sendNotificationAll,
    sendProfileNotificationAll,
    sendNotificationSingle2,
    matrimonial,
    matrimonial2
}