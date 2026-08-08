const userQO = require('../qo/user.qo');
const utils = require('../utils');
const date = require('date-and-time');

exports.membershipPlanService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.membershipPlanQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.membershipPlanCheckService = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            if (result.remaining_contact_views >= 1) {

                callback({ code: 500, msg: "your already have active plan", data: result })

            } else {

                callback({ code: 200, msg: "no plan", data: result })

            }

        } else {

            callback({ code: 200, msg: "no plan", data: result })

        }

    }).catch(err => {
        callback({ code: 200, msg: "no plan", data: "" })
    })

}

exports.membershipPlanCheckService2 = async (json, callback) => {
    console.log("JSON", json);

    await userQO.membershipPlanCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        callback({ code: 200, msg: "your have plan", data: result })


    }).catch(err => {
        callback({ code: 500, msg: "no plan", data: "" })
    })

}

exports.planVisitService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.planVisitQO(json).then(result => {
        callback({ code: 200, msg: "success" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.planTranService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.planTranQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.planTranUpdateService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.planTranUpdateQO(json).then(result => {
        callback({ code: 200, msg: "updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.updateUserPlanService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.getPlanDetails(json).then(async planDetails => {
        await userQO.updateUserPlanQO(json, planDetails).then(result => {
            callback({ code: 200, msg: "user plan updated successfully", up_id: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })

}
exports.profileStatusService = async (json, callback) => {
    console.log("JSON", json);

    await userQO.getProfileDetails(json).then(async resultS => {

        if (resultS.status == 'NEW') {
            callback({ code: 500, msg: "Your profile is not active" })
        } else {
            await userQO.profileStatusQO(json).then(result => {
                callback({ code: 200, msg: "updated successfully" })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })
        }
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.changePasswordService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.changePasswordQO(json).then(result => {
        callback({ code: 200, msg: "updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.checkPlanService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');
        console.log("11111", result);
        if (result.remaining_contact_views >= 1) {
            if (result.end_date >= dateT) {

                const remaining_contact_views = result.remaining_contact_views - 1;
                console.log("remaining_contact_views", remaining_contact_views);

                await userQO.checkContactViewQO(json, remaining_contact_views, result.plan_id).then(async resultC => {
                    if (resultC) {

                    } else {
                        await userQO.planCountDesQO(json, remaining_contact_views, result.plan_id).then(async result => {

                        })
                        await userQO.insertContactViewQO(json, remaining_contact_views, result.plan_id).then(result => {
                        })
                    }
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })


                callback({ code: 200, msg: "success", data: result })
            } else {
                callback({ code: 500, msg: "your membership plan is expired" })
            }
        } else {
            console.log("222222");
            if (result.end_date >= dateT) {

                await userQO.checkContactViewQO(json).then(async resultC => {
                    console.log("resultC", resultC);
                    if (resultC) {
                        callback({ code: 200, msg: "Success", data: result })
                    } else {
                        callback({ code: 500, msg: "your membership plan is expired" })
                    }
                }).catch(err => {
                    callback({ code: 500, msg: "your membership plan is expired" })
                })



            } else {
                callback({ code: 200, msg: "your membership plan is expired" })
            }


        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}


exports.searchDashService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.searchDashQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.searchDashServiceP = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.searchDashQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })


        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }


    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.thirtyPlusService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.thirtyPlusQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.thirtyPlusServiceP = async (json, callback) => {
    console.log("JSON2", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.thirtyPlusQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.divorceProfilesService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.divorceProfilesQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.divorceProfilesServiceP = async (json, callback) => {
    console.log("JSON", json);


    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.divorceProfilesQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.disabilityProfilesService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.disabilityProfilesQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.disabilityProfilesServiceP = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.disabilityProfilesQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })

}

exports.advanceSearchService = async (json, callback) => {
    console.log("JSON", json);

    if (json.city_id == "" && json.state_id != "" && json.country_id != "") {
        console.log("STATE");
        await userQO.advanceSearchStateQO(json).then(result => {
            callback({ code: 200, msg: "success", data: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    } else if (json.city_id == "" && json.state_id == "" && json.country_id != "") {
        console.log("COUNTRY");
        await userQO.advanceSearchCountryQO(json).then(result => {
            callback({ code: 200, msg: "success", data: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    } else {
        console.log("ELSE");
        await userQO.advanceSearchQO(json).then(result => {
            callback({ code: 200, msg: "success", data: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }
}




exports.advanceSearchServiceP = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            if (json.city_id == "" && json.state_id != "" && json.country_id != "") {
                console.log("STATE");
                await userQO.advanceSearchStateQOP(json).then(result => {
                    callback({ code: 200, msg: "success", data: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })
            } else if (json.city_id == "" && json.state_id == "" && json.country_id != "") {
                console.log("COUNTRY");
                await userQO.advanceSearchCountryQOP(json).then(result => {
                    callback({ code: 200, msg: "success", data: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })
            } else {
                console.log("ELSE");
                await userQO.advanceSearchQOP(json).then(result => {
                    callback({ code: 200, msg: "success", data: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })
            }


        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.updateTokenService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.updateTokenServiceQO(json).then(result => {
        callback({ code: 200, msg: "token updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.companyContactsService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.companyContactsQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.sendFeedbackService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.sendFeedbackQO(json).then(result => {
        callback({ code: 200, msg: "Your query submitted successfully.", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.newProfilesService = async (json, callback) => {
    console.log("JSON", json);

    if (json.gender != "") {
        console.log("true");
        await userQO.newProfilesGenderQO(json).then(result => {
            callback({ code: 200, msg: "success", data: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })

    } else {
        console.log("false");
        await userQO.newProfilesQO(json).then(result => {
            callback({ code: 200, msg: "success", data: result })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }
}
exports.newProfilesServiceP = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            if (json.gender != "") {
                console.log("true");
                await userQO.newProfilesGenderQOP(json).then(result => {
                    callback({ code: 200, msg: "success", data: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })

            } else {
                console.log("false");
                await userQO.newProfilesQOP(json).then(result => {
                    callback({ code: 200, msg: "success", data: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })
            }

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.needPartnersService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.needPartnersQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.needPartnersServiceP = async (json, callback) => {
    console.log("JSON", json);
    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.needPartnersQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })

}
exports.widowProdilesService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.widowProdilesQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.widowProdilesServiceP = async (json, callback) => {
    console.log("JSON", json);

    await userQO.planCheckQO(json).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');

        if (result.end_date >= dateT) {

            await userQO.widowProdilesQOP(json).then(result => {
                callback({ code: 200, msg: "success", data: result })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        } else {
            callback({ code: 500, msg: "your membership plan is expired" })
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.forgotPasswordService = async (json, callback) => {
    console.log("JSON", json);

    await userQO.getUserPassword(json).then(result => {
        // callback({ code: 200, msg: "success", data: result })
        // utils.sendSMS('8109930803', 'Sujeet', (result)=>{})

        var message = `Dear ${result.first_name} ${result.last_name} ( VR${result.profile_id} ), 
        Your password for Vishwakarma Rishtey account is '${result.password}'.
        Regards 
        Vishwakarma Rishtey
        `;

        var messageEmail = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Vishwakarma Rishtey Password Details</title>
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
            color: #FFF;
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
            color: #fff;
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
            <h1>Vishwakarma Rishtey Password Details</h1>
        </div>
        <div class="content">
            <p>Dear ${result.first_name} ${result.last_name} ( VR${result.profile_id} ),</p>
            <p>Your Password for Vishwakarma Rishtey account is - </p>
            <a href="#" class="button">'${result.password}'</a>
            <p>If you did not request a password reset, you can safely ignore this email. Your password will remain unchanged.</p>
            <p>Thank you for using Vishwakarmarishtey.com!</p>
            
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
            <p>The Vishwakarma Rishtey Team [ 2024 ]<br></p>
            <p>
                Customer Care Number For Complaint & Feedback - +91-7415229941 ( 10.30 AM - 6.00 PM )
            </p>
        </div>
        <div class="footer">
            &copy; 2024 Vishwakarma Rishtey. All Rights Reserved.
        </div>
    </div>
</body>
</html>
`;

        utils.sendSMS(result.mobile_number, message, (result) => { })
        utils.sendEmail(json.email, "Vishwakarma Rishtey Password", messageEmail, (result) => { })

        callback({ code: 200, msg: "Password send to your email id and mobile number." })



    }).catch(err => {
        callback({ code: 500, msg: err })
    })




    /* await userQO.widowProdilesQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    }) */
}

exports.sendNotificationAllService = async (json, callback) => {
    console.log("JSON", json);

    utils.sendNotificationAll(
        json.title,
        json.body,
        json.type,
        json.image, (result) => { });
    callback({ code: 200, msg: "Notification sent successfully" })


    /*     await userQO.getAllToken(json).then(result => {
    
            // console.log("TOKEN", result );
    
            tokenConveter(result, (newToken) => {
                // console.log("TOKEN", newToken );
                utils.sendNotification(newToken,
                    json.title,
                    json.message,
                    json.flag, (result) => { });
            })
    
    
    
            callback({ code: 200, msg: "Notification sent successfully" })
    
        }).catch(err => {
            callback({ code: 500, msg: err })
        }) */
}

var tokenConveter = (token, callback) => {

    var newToken = [];

    for (var i = 0; i < token.length; i++) {

        newToken.push(token[i].fcm_token);

    }
    callback(newToken);
}


exports.sendNotificationSingleService = async (json, callback) => {
    console.log("JSON", json);

    utils.sendNotificationSingle(
        json.token,
        json.title,
        json.body,
        json.type,
        json.image,
        (result) => { });

    callback({ code: 200, msg: "Notification sent successfully" })

}
exports.sendNotificationProfileService = async (json, callback) => {
    console.log("JSON", json);

    if (json.profile_id !== null && json.profile_id !== undefined) {

        // FETCH PROFILE
        const result = await userQO.getSingleProfile(json);

        console.log("PROFILE RESULT", result);

        let status = result.status;

        if (status.toLowerCase() !== "active") {
            return callback({
                code: 500,
                msg: "Profile is not active"
            });
        }

        let image_base_url = `https://vishwakarmarishtey.com:4014/public/uploads/`;


        let profile_id = json.profile_id;

        let first_name = result.first_name;
        let last_name = result.last_name;
        let height = result.height;
        let profile_picture_name = result.profile_picture_name;
        let city_name = result.city_name;
        let state_name = result.state_name;

        let title =
            "Meet - " +
            first_name +
            " " +
            last_name +
            " (VR - " +
            profile_id +
            ")";

        let desc =
            height + ", " + city_name + " " + state_name;

        let image_url =
            image_base_url + profile_picture_name;

        console.log("title", title);
        console.log("desc", desc);
        console.log("image_url", image_url);

        // SEND NOTIFICATION
        utils.sendProfileNotificationAll(
            title,
            desc,
            "profile_view",
            image_url,
            profile_id,
            (result) => { });

        callback({ code: 200, msg: "Notification sent successfully" })

    } else {

        callback({
            code: 400,
            msg: "Profile id missing"
        });
    }




}
exports.sendNotificationProfileSingleService = async (json, callback) => {
    try {

        console.log("JSON", json);

        if (json.profile_id !== null && json.profile_id !== undefined) {

            // FETCH PROFILE
            const result = await userQO.getSingleProfile(json);

            console.log("PROFILE RESULT", result);

            let status = result.status;

            if (status.toLowerCase() !== "active") {
                return callback({
                    code: 500,
                    msg: "Profile is not active"
                });
            }

            let image_base_url = `https://vishwakarmarishtey.com:4014/public/uploads/`;


            let profile_id = json.profile_id;

            let first_name = result.first_name;
            let last_name = result.last_name;
            let height = result.height;
            let profile_picture_name = result.profile_picture_name;
            let city_name = result.city_name;
            let state_name = result.state_name;

            let title =
                "Meet - " +
                first_name +
                " " +
                last_name +
                " (VR - " +
                profile_id +
                ")";

            let desc =
                height + ", " + city_name + " " + state_name;

            let image_url =
                image_base_url + profile_picture_name;

            console.log("title", title);
            console.log("desc", desc);
            console.log("image_url", image_url);

            // SEND NOTIFICATION
            utils.sendNotificationSingle2(
                json.token,
                title,
                desc,
                "profile_view",
                image_url,
                profile_id,
                (result) => {
                    console.log("Notification Result", result);
                }
            );

            callback({
                code: 200,
                msg: "Notification sent successfully"
            });

        } else {

            callback({
                code: 400,
                msg: "Profile id missing"
            });
        }

    } catch (err) {

        console.log("ERROR", err);

        callback({
            code: 500,
            msg: err.message || err
        });
    }
};
exports.getCitiesIdsService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.getStateIdsQO(json).then(async result => {

        var ids = []
        for (var i = 0; i < result.length; i++) {

            ids.push(result[i].id)
        }
        // console.log("ROE0", ids);

        var ids_str = ids.toString().replace(/[\[\]']+/g, '')
        //console.log("ROE0", ids_str);

        await userQO.getCitiesIdsQO(ids_str).then(async result2 => {

            var idss = []
            for (var i = 0; i < result2.length; i++) {

                idss.push(result2[i].id)
            }

            var idss_str = idss.toString().replace(/[\[\]']+/g, '')
            callback({ code: 200, msg: "success", data: idss_str })

        }).catch(err => {
            callback({ code: 500, msg: err })
        })

        //  callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}


exports.getReportListService = async (json, callback) => {

    await userQO.getReportListQO().then(async result2 => {

        callback({ code: 200, msg: "success", data: result2 })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.reportProfileService = async (json, callback) => {

    await userQO.reportProfileServiceQO(json).then(async result2 => {

        callback({ code: 200, msg: "Profile reported successfully" })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.initTranService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.initTranQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.phonePeCallback = async (json, callback) => {

    const responseDataStrung = json.response;
    const responseData = JSON.parse(responseDataStrung);
    // console.log('responseData', responseData);

    // {"success":true,"code":"PAYMENT_SUCCESS","message":"Your payment is successful.","data":{"merchantId":"PGTESTPAYUAT71","merchantTransactionId":"a6295fb3c3d040dfb803d63e3e","transactionId":"T2401272119475741114424","amount":100,"state":"COMPLETED","responseCode":"SUCCESS","paymentInstrument":{"type":"NETBANKING","pgTransactionId":"1995464773","pgServiceTransactionId":"PG2212291607083344934300","bankTransactionId":null,"bankId":""}}}

    // Extract code and message
    const success = responseData.success;
    const code = responseData.code;
    const message = responseData.message;

    const data = responseData.data;

    const merchantTransactionId = data.merchantTransactionId;
    const transactionId = data.transactionId;

    const paymentInstrument = data.paymentInstrument;
    const paymentType = paymentInstrument.type

    let status = 'FALIED';
    if (success) {
        status = 'SUCCESS'
    }


    await userQO.phonePeCallbackQO(transactionId, paymentType, status, merchantTransactionId, responseDataStrung).then(async d => {

        await userQO.getPaymentData(merchantTransactionId).then(async paymentDetails => {
            console.log('paymentDetails', paymentDetails);

            await userQO.getPlanData(paymentDetails.plan_id).then(async planDetails => {
                console.log('planDetails', planDetails);

                await userQO.insertUserPlanQO(paymentDetails.profile_id, transactionId, paymentDetails.plan_id, planDetails).then(result => {
                    console.log('insertUserPlanQO', result);

                    callback({ code: 200, msg: "user plan updated successfully" })

                }).catch(err => {
                    callback({ code: 500, msg: err })
                })

            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        }).catch(err => {
            callback({ code: 500, msg: err })
        })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}


exports.checkPaymentStatusService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.checkPaymentStatusQO(json).then(result => {

        let data = {}

        if (result != null) {
            callback({ code: 200, msg: "success", data: result })
        } else {
            callback({ code: 200, msg: "success", data: data })
        }
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.paymentHistoryService = async (json, callback) => {
    console.log("JSON", json);
    await userQO.paymentHistoryQO(json).then(result => {

        callback({ code: 200, msg: "success", data: result })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.updateUserPlanServiceAdmin = async (json, callback) => {
    console.log("JSON", json);
    await userQO.getPlanDetails(json).then(async planDetails => {
        await userQO.getPlanDetailsAdmin(json).then(async remainingDate => {
            await userQO.planTranAdminQO(json).then(async paymentDetails => {
                await userQO.updateUserPlanAdminQO(json, planDetails, paymentDetails, remainingDate).then(result => {
                    callback({ code: 200, msg: "user plan updated successfully", up_id: result })
                }).catch(err => {
                    callback({ code: 500, msg: err })
                })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        }).catch(err => {
            callback({ code: 500, msg: err })
        })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}