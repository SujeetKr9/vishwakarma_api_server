const profileService = require('../service/profile.service');
const utils = require('../utils');
const jwt = require("jsonwebtoken");


exports.newProfiles = (req, res) => {

    let token = req.get("authorization");
    console.log("DDDDDDDDDD", token);
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.newProfilesService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.newProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.profileDetails = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.profileDetailsService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }


    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.profileDetailsService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.profileDetails2 = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["user_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["user_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.profileDetailsService2(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }


    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.profileDetailsService2(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.profileUpdate = async (json, image, callback) => {
    profileService.profileUpdateService(json, image, (result) => { callback(result) });
}
exports.addProfilePicture = async (json, image, callback) => {
    profileService.addProfilePictureService(json, image, (result) => { callback(result) });
}


exports.updatePI = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.updatePIService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }



    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.updatePIService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.updateCI = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.updateCIService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.updateCIService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.updateRI = (req, res) => {


    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.updateRIService(json, (result) => { res.send(result) });

                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.updateRIService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.updateMY = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.updateMYService(json, (result) => { res.send(result) });

                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.updateMYService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

// Login
exports.login = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    profileService.loginService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.getGallery = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    profileService.getGalleryService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.removePicture = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.removePictureService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.removePictureService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.setProfilePicture = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.setProfilePictureService(json, (result) => { res.send(result) });

                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.setProfilePictureService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendInterest = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["sent_by_profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["sent_by_profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.sendInterestService(json, (result) => { res.send(result) });

                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.sendInterestService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendShortlist = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.sendShortlistService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.sendShortlistService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.cancelShortlist = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.cancelShortlistService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.cancelShortlistService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sProfiles = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.sProfilesService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.sProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.lProfiles = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.lProfilesService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.lProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.likeCancel = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["sent_by_profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["sent_by_profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.likeCancelService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.likeCancelService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.likeDecline = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {

                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["received_by_profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["received_by_profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.likeDeclineService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.likeDeclineService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.likeAccept = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["received_by_profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["received_by_profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.likeAcceptService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.likeAcceptService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.profileView = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["viewer_profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["viewer_profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                profileService.profileViewService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }


    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.profileViewService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.viewProfiles = (req, res) => {

    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            if (err) {
                console.log("TOKEN ERROR", err);
                return res.json({
                    code: 401,
                    message: "Invalid Token..."
                });
            } else {
                let json = req.body;
                const profile_id = decoded.result.profile_id;
                if (profile_id == null) {
                    json["profile_id"] = "";
                    console.log("NEW JSON", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON", json);
                }
                console.log("LOGIN TOKEN", json);
                profileService.viewProfilesService(json, (result) => { res.send(result) });


                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    // profileService.viewProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.successStory = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
        profileService.successStoryService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.getSliderList = (req, res) => {
    profileService.getSliderList(req.body, (result) => { res.send(result) });

}