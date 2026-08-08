const registrationService = require('../service/registration.service');
const utils = require('../utils');
const jwt = require("jsonwebtoken");


exports.updateWhatsappDetails = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.updateWhatsappDetailService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.getRegData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getRegPIData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegPIDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getRegRIData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegRIDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getRegEIData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegEIDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getRegFIData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegFIDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getRegAllData = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getRegAllDataService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getState = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getStateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.getCity = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.getCityService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.userReg = (req, res) => {
    // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
    registrationService.userRegService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.piUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.piUpdateService(json, (result) => { res.send(result) });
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
    // registrationService.piUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}

exports.riUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.riUpdateService(json, (result) => { res.send(result) });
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
    // registrationService.riUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.ciUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.ciUpdateService(json, (result) => { res.send(result) });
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
    // registrationService.ciUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.eiUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.eiUpdateService(json, (result) => { res.send(result) });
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
    // registrationService.eiUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.fiUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.fiUpdateService(json, (result) => { res.send(result) });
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
    // registrationService.fiUpdateService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}
exports.partnerPreUpdate = (req, res) => {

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
                console.log("NEW JSON", json);
                registrationService.partnerPreService(json, (result) => { res.send(result) });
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
    // registrationService.partnerPreService(req.body, (result) => { res.send(result) });
    // } else {
    //     res.send({ code: 401, msg: "Please check authorization!" })
    // }
}