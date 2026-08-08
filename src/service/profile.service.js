const profileQO = require('../qo/profile.qo');
const userQO = require('../qo/user.qo');
const utils = require('../utils');
const date = require('date-and-time');
const token = require('../auth/token_jwt')


exports.newProfilesService = async (json, callback) => {
    console.log("JSON", json);

    var newProfiles = [];
    var newProfiles2 = [];
    var resentView = [];

    if (json.is_login == "1") {
        console.log("true");

        await profileQO.profileDetailsQO2(json).then(async resultDetails => {
            // console.log("resultDetails", resultDetails);

            console.log("STATE", resultDetails.state_name);
            await profileQO.getNewProfilesQO3(resultDetails.gender, resultDetails.state_name).then(result => {
                newProfiles = result;
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

            await profileQO.getNewProfilesQO2(resultDetails.gender).then(result => {
                newProfiles2 = result;
            }).catch(err => {
                callback({ code: 500, msg: err })
            })

        }).catch(err => {
            //  callback({ code: 500, msg: err })
        })

        await profileQO.getResentViewedProfilesQO(json).then(resultRes => {
            resentView = resultRes;
        }).catch(err => {
            // callback({ code: 500, msg: err })
        })

        callback({
            code: 200,
            msg: "success",
            data: newProfiles2,
            data2: newProfiles,
            recent_view: resentView
        })

    } else {
        console.log("false");
        await profileQO.getNewProfilesQO(json).then(result => {
            callback({
                code: 200,
                msg: "success",
                data: result,
                data2: [],
                recent_view: []
            })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }
}

exports.profileDetailsService = async (json, callback) => {
    console.log("JSON", json);

    var plan_status = false;


    await profileQO.planCheckQO2(json.profile_id).then(async result => {
        console.log("planCheckQO", result);
        const dateT = date.format(new Date(), 'YYYY-MM-DD');
        if (result.end_date >= dateT) {
            plan_status = true;
            /* if (result.remaining_contact_views >= 1) {
                shield_mark = true ;
            } */

        }
    }).catch(err => {
    })





    await profileQO.profileCountQO(json).then(async resultC => {
        await profileQO.profileDetailsQO2(json).then(result => {
            callback({
                code: 200,
                msg: "success",
                plan_status: plan_status,
                image_count: resultC.image_count,
                data: result
            })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.profileDetailsService2 = async (json, callback) => {
    console.log("JSON", json);

    var shield_mark = false;
    var userPlan = false;
    var contactView = { status: false };
    var interestData = { status: false };
    var shortlistData = { status: false };
    var contactDetails = "";

    await profileQO.planCheckQO2(json.profile_id).then(async result => {
        console.log("planCheckQO", result);
        const dateT = date.format(new Date(), 'YYYY-MM-DD');
        if (result.end_date >= dateT) {
            if (result.remaining_contact_views >= 1) {
                shield_mark = true;
            }
        }
    }).catch(err => {
    })


    await profileQO.planCheckQO2(json.user_id).then(async result => {
        const dateT = date.format(new Date(), 'YYYY-MM-DD');
        if (result.end_date >= dateT) {
            userPlan = true;
            await profileQO.profileContactDetails(json.profile_id).then(cd => {
                contactDetails = cd;
            }).catch(err => {
                // callback({ code: 500, msg: err })
            })
        }
    }).catch(err => {
    })


    await profileQO.contactViewQO(json).then(async resultCont => {
        console.log("resultCont", resultCont);
        await profileQO.planCheckQO2(json.user_id).then(async result => {
            console.log("planCheckQO", result);
            const dateT = date.format(new Date(), 'YYYY-MM-DD');
            if (result.end_date >= dateT) {
                contactView = { status: true, data: resultCont };

            }
        }).catch(err => {
        })
    }).catch(err => {
    })

    await profileQO.profileInterestQO(json).then(async resultInt => {
        interestData = { status: true, data: resultInt };
    }).catch(err => {
        // callback({ code: 500, msg: err })
    })

    await profileQO.profileShotlistQO(json).then(async resultS => {
        shortlistData = { status: true, data: resultS };
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })

    let profile_view_count = 0;
    await profileQO.getProfileViewCountQO(json).then(async resultPV => {
        
        profile_view_count = resultPV.unique_viewers
    }).catch(err => {
        //  callback({ code: 500, msg: err })
    })
    await profileQO.profileCountQO(json).then(async resultC => {
        await profileQO.profileDetailsQO(json).then(result => {
            callback({
                code: 200, msg: "success",
                shield_mark: shield_mark,
                contact_view: contactView,
                image_count: resultC.image_count,
                interest: interestData,
                shortlist: shortlistData,
                data: result,
                user_plan: userPlan,
                contact_data: contactDetails,
                profile_view_count: profile_view_count
            })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.profileUpdateService = async (json, image, callback) => {
    await profileQO.deleteOldProfileImageQO(json).then(async result => {
        await profileQO.insertImageQO(json, image).then(async result => {
            await profileQO.profileUpdateQO(json, image).then(result => {
                callback({ code: 200, msg: "Profile Image updated successfully" })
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

exports.addProfilePictureService = async (json, image, callback) => {

    await profileQO.insertImageQO(json, image).then(async result => {
        callback({ code: 200, msg: "Profile Image updated successfully", image_name: image })

    }).catch(err => {
        callback({ code: 500, msg: err })
    })

}

exports.updatePIService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.updatePIQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.updateCIService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.updateCIQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.updateRIService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.updateRIQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.updateMYService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.updateMYQO(json).then(result => {
        callback({ code: 200, msg: "success", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
// Login
exports.loginService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.loginQO(json).then(async result => {
        const data = {
            profile_id: result.profile_id,
            email: json.email,
            password: json.password
        }
        await profileQO.updateLastLogin(result.profile_id).then(async res => {}).catch(err => {})

        token.createToken(data, (err, resultsToken) => {
            if (err) {
                console.log(err);
                callback({ code: 401, msg: "something went wrong !!" })
            } else {
                callback({ code: 200, msg: "login success", data: result, token: resultsToken })
            }
        });
    }).catch(err => {
        callback({ code: 5002, msg: err })
    })
}

exports.getGalleryService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.getGalleryQO(json).then(async result => {
        await profileQO.getUserProfileQO(json).then(resul2 => {
            callback({ code: 200, msg: "success", data: result, profile_image: resul2 })
        }).catch(err => {
            callback({ code: 500, msg: err })
        })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.removePictureService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.removePictureQO(json).then(result => {
        callback({ code: 200, msg: "Deleted successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.setProfilePictureService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.profileUpdateQO(json, json.image_name).then(result => {
        callback({ code: 200, msg: "Profile Image updated successfully" })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.sendInterestService = async (json, callback) => {
    console.log("JSON", json.sent_by_profile_id);


    await profileQO.profileDetailsNotiQO(json.sent_by_profile_id).then(async resultR => {
        // console.log("result", result);
        if (resultR.status == "ACTIVE" || resultR.status == "HIDDEN") {

            await profileQO.getProfileTokenQO({ profile_id: json.received_by_profile_id, name_id: json.sent_by_profile_id }).then(resultT => {

                if (resultT.fcm_token == "" || resultT.fcm_token == "null" || resultT.fcm_token == null) {
                    console.log("No Token found !");
                } else {
                    var title = resultT.first_name + " send you interest";
                    utils.sendNotification(resultT.fcm_token,
                        title,
                        "Vishwakarma Rishtey !",
                        "like", (result) => { });
                }

            })


            await profileQO.sendInterestQO(json).then(resultI => {
                callback({ code: 200, msg: "Interest send successfully" })
            }).catch(err => {
                callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative" })
            })
        } else {
            callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative." })
        }

    }).catch(err => {
        callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative.." })
    })
}

exports.sendShortlistService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.profileDetailsNotiQO(json.profile_id).then(async result => {
        console.log("STATUS", result);
        if (result.status == "ACTIVE" || result.status == "HIDDEN") {

            await profileQO.getProfileTokenQO({ profile_id: json.shortlist_profile_id, name_id: json.profile_id }).then(resultT => {

                if (resultT.fcm_token == "" || resultT.fcm_token == "null" || resultT.fcm_token == null) {
                    console.log("No Token found !");
                } else {
                    var title = resultT.first_name + " shortlisted your profile";
                    utils.sendNotification(resultT.fcm_token,
                        title,
                        "Vishwakarma Rishtey !",
                        "like", (result) => { });
                }
            })

            await profileQO.sendShortlistQO(json).then(result => {
                callback({ code: 200, msg: "Shortlisted successfully" })
            }).catch(err => {
                callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative" })
            })
        } else {
            callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative" })
        }
    }).catch(err => {
        callback({ code: 500, msg: "Your account is not active please wait for activation or call our representative" })
    })
}
exports.cancelShortlistService = async (json, callback) => {
    console.log("JSON", json);

    await profileQO.cancelShortlistQO(json).then(result => {
        callback({ code: 200, msg: "Removed from shortlist" })
    }).catch(err => {
        callback({ code: 500, msg: "Failed!" })
    })

}

exports.sProfilesService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.sProfilesQO(json).then(result => {
        callback({ code: 200, msg: "Shortlisted profiles", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.lProfilesService = async (json, callback) => {
    console.log("JSON", json);
    var likeSend = [];
    var likeRec = [];

    await profileQO.lProfilesQO(json).then(async result => {
        likeSend = result;
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
    await profileQO.lrProfilesQO(json).then(resultR => {
        likeRec = resultR;
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
    callback({
        code: 200,
        msg: "Liked profiles",
        like_send: likeSend,
        like_receive: likeRec
    })

    // callback({ code: 200, msg: "Liked profiles", data: result })

}
exports.likeCancelService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.likeCancelQO(json).then(result => {
        callback({ code: 200, msg: "Canceled", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.likeDeclineService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.likeDeclineQO(json).then(result => {

        callback({ code: 200, msg: "Declined", data: result })

        profileQO.getProfileTokenQO({ profile_id: json.received_by_profile_id, name_id: json.sent_by_profile_id }).then(resultT => {

            if (resultT.send_fcm_token == "" || resultT.send_fcm_token == "null" || resultT.send_fcm_token == null) {
                console.log("No Token found !");
            } else {
                var title = resultT.first_name + " declined your interest";
                utils.sendNotification(resultT.send_fcm_token,
                    title,
                    "Vishwakarma Rishtey !",
                    "like", (result) => { });
            }

        })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.likeAcceptService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.likeAcceptQO(json).then(result => {
        callback({ code: 200, msg: "Accepted", data: result })
        profileQO.getProfileTokenQO({ profile_id: json.received_by_profile_id, name_id: json.sent_by_profile_id }).then(resultT => {

            if (resultT.send_fcm_token == "" || resultT.send_fcm_token == "null" || resultT.send_fcm_token == null) {
                console.log("No Token found !");
            } else {
                var title = resultT.first_name + " accepted your interest";
                utils.sendNotification(resultT.send_fcm_token,
                    title,
                    "Vishwakarma Rishtey !",
                    "like", (result) => { });
            }

        })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.profileViewService = async (json, callback) => {

    await profileQO.profileViewQO(json).then(async result => {

        if (result == true) {
            callback({ code: 200, msg: "Already Viewed" })
        } else {
            await profileQO.profileViewInsertQO(json).then(result2 => {
                callback({ code: 200, msg: "Viewed", data: result2 })
                profileQO.getProfileTokenQO({ profile_id: json.viewed_profile_id, name_id: json.viewer_profile_id }).then(resultT => {


                    if (resultT.fcm_token == "" || resultT.fcm_token == "null" || resultT.fcm_token == null) {
                        console.log("No Token found !");
                    } else {
                        if (resultT.status == "ACTIVE") {
                            var title = resultT.first_name + " has viewed your profile";
                            utils.sendNotification(resultT.fcm_token,
                                title,
                                "Vishwakarma Rishtey !",
                                "view", (result) => { });
                        } else {
                            console.log("Profile is not ACTIVE");
                        }

                    }

                })

            }).catch(err => {
                callback({ code: 500, msg: err })
            })
        }
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}
exports.viewProfilesService = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.viewProfilesQO(json).then(result => {
        callback({ code: 200, msg: "views profiles", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.successStoryService = async (json, callback) => {
    console.log("JSON", json);

    var years = []
    await profileQO.successStoryYearQO(json).then(result => {

        for(var i = 0; i < result.length; i++){
            years.push(result[i]["year"])
        }

    }).catch(err => {
        callback({ code: 500, msg: err })
    })

    await profileQO.successStoryQO(json).then(result => {
        callback({ code: 200, msg: "success", story: result, years : years })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}

exports.getSliderList = async (json, callback) => {
    console.log("JSON", json);
    await profileQO.getSliderListQO(json).then(result => {
        callback({ code: 200, msg: "views profiles", data: result })
    }).catch(err => {
        callback({ code: 500, msg: err })
    })
}