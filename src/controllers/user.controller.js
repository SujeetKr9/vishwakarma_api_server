const userService = require('../service/user.service');
const utils = require('../utils');
const token = require('../auth/token_jwt')
const jwt = require("jsonwebtoken");

require('dotenv').config()

exports.token = (req, res) => {
    token.create(req.body, (err, results) => {
        if (err) {
            console.log(err);

            res.status(200).json({ code: 401, message: err })
        }

        res.status(200).json({
            code: 200,
            // image_base_url: `http://192.168.43.124:4014/public/uploads/`,
            image_base_url: `https://vishwakarmarishtey.com:4014/public/uploads/`,
            token: results
        })
    });
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    //     userService.membershipPlanService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.membershipPlan = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.membershipPlanService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.membershipPlanCheck = (req, res) => {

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
                userService.membershipPlanCheckService(json, (result) => { res.send(result) });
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
    // userService.membershipPlanCheckService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.membershipPlanCheck2 = (req, res) => {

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
                userService.membershipPlanCheckService2(json, (result) => { res.send(result) });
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
    // userService.membershipPlanCheckService2(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}


exports.planVisit = (req, res) => {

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
                userService.planVisitService(json, (result) => { res.send(result) });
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
    // userService.planVisitService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.planTran = (req, res) => {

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
                userService.planTranService(json, (result) => { res.send(result) });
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
    // userService.planTranService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.planTranUpdate = (req, res) => {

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
                userService.planTranUpdateService(json, (result) => { res.send(result) });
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
    // userService.planTranUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.updateUserPlan = (req, res) => {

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
                userService.updateUserPlanService(json, (result) => { res.send(result) });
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
    // userService.updateUserPlanService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.profileStatus = (req, res) => {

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
                userService.profileStatusService(json, (result) => { res.send(result) });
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
    // userService.profileStatusService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.changePassword = (req, res) => {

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
                userService.changePasswordService(json, (result) => { res.send(result) });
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
    // userService.changePasswordService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.checkPlan = (req, res) => {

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
                userService.checkPlanService(json, (result) => { res.send(result) });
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
    // userService.checkPlanService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.searchDash = (req, res) => {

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
                userService.searchDashService(json, (result) => { res.send(result) });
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
    // userService.searchDashService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.searchDashP = (req, res) => {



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
                userService.searchDashServiceP(json, (result) => { res.send(result) });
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
    // userService.searchDashServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.thirtyPlus = (req, res) => {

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

                userService.thirtyPlusService(json, (result) => { res.send(result) });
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
    // userService.thirtyPlusService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.thirtyPlusP = (req, res) => {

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
                userService.thirtyPlusServiceP(json, (result) => { res.send(result) });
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
    // userService.thirtyPlusServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.divorceProfiles = (req, res) => {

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
                userService.divorceProfilesService(json, (result) => { res.send(result) });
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
    // userService.divorceProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.divorceProfilesP = (req, res) => {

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
                userService.divorceProfilesServiceP(json, (result) => { res.send(result) });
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
    // userService.divorceProfilesServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.disabilityProfiles = (req, res) => {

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
                userService.disabilityProfilesService(json, (result) => { res.send(result) });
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
    // userService.disabilityProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.disabilityProfilesP = (req, res) => {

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
                userService.disabilityProfilesServiceP(json, (result) => { res.send(result) });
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
    // userService.disabilityProfilesServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.advanceSearch = (req, res) => {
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
                userService.advanceSearchService(json, (result) => { res.send(result) });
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
    // userService.advanceSearchService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.advanceSearchP = (req, res) => {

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
                userService.advanceSearchServiceP(json, (result) => { res.send(result) });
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
    // userService.advanceSearchServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.updateToken = (req, res) => {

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
                userService.updateTokenService(json, (result) => { res.send(result) });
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
    // userService.updateTokenService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.companyContacts = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.companyContactsService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendFeedback = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.sendFeedbackService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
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
                userService.newProfilesService(json, (result) => { res.send(result) });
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
    // userService.newProfilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.newProfilesP = (req, res) => {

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
                userService.newProfilesServiceP(json, (result) => { res.send(result) });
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
    // userService.newProfilesServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.needPartners = (req, res) => {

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
                userService.needPartnersService(json, (result) => { res.send(result) });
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
    // userService.needPartnersService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.needPartnersP = (req, res) => {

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
                userService.needPartnersServiceP(json, (result) => { res.send(result) });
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
    // userService.needPartnersServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.widowProdiles = (req, res) => {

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
                userService.widowProdilesService(json, (result) => { res.send(result) });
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
    // userService.widowProdilesService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.widowProdilesP = (req, res) => {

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
                userService.widowProdilesServiceP(json, (result) => { res.send(result) });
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
    // userService.widowProdilesServiceP(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.forgotPassword = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.forgotPasswordService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendNotificationAll = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.sendNotificationAllService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendNotificationSingle = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.sendNotificationSingleService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendNotificationProfile = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.sendNotificationProfileService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.sendNotificationProfileSingle = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.sendNotificationProfileSingleService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getCitiesIds = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.getCitiesIdsService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.getReportList = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.getReportListService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}


exports.reportProfile = (req, res) => {

    let token = req.get("authorization");
    console.log("DDDDDDDDDD", token);
    if (token) {
        token = token.slice(7);
        jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
            console.log("decoded", decoded);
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
                    console.log("NEW JSON 1", json);
                } else {

                    json["profile_id"] = profile_id;
                    console.log("NEW JSON 2", json);
                }
                userService.reportProfileService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }
}

exports.initTran = (req, res) => {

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
                } else {

                    json["profile_id"] = profile_id;
                }
                userService.initTranService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

}

exports.phonePeCallback = (req, res) => {


    let token = req.get("authorization");
    if (token) {
        token = token.slice(7);
        const mytoken = process.env.CALLBACK_TOKEN

        if (mytoken === mytoken) {
            userService.phonePeCallback(req.body, (result) => { res.send(result) });
        } else {
            return res.json({
                code: 401,
                message: "Invalid Token..."
            });
        }
    }

}

exports.checkPaymentStatus = (req, res) => {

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
                } else {

                    json["profile_id"] = profile_id;
                }
                userService.checkPaymentStatusService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

}

exports.paymentHistory = (req, res) => {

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
                } else {

                    json["profile_id"] = profile_id;
                }
                userService.paymentHistoryService(json, (result) => { res.send(result) });
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

}


exports.updateUserPlanAdmin = (req, res) => {

    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    userService.updateUserPlanServiceAdmin(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}