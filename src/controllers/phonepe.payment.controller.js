const paymentService = require('../service/phonepe.payment.service');
const utils = require('../utils');
const token = require('../auth/token_jwt')
const jwt = require("jsonwebtoken");

require('dotenv').config()

exports.getPhonePeToken = (req, res) => {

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
                paymentService.getPhonePeToken(json, (result) => { res.send(result) });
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

exports.createPhonepeOrder = (req, res) => {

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
                paymentService.createPhonepeOrder(json, (result) => { res.send(result) });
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

exports.createPhonepeOrderSDK = (req, res) => {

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
                paymentService.createPhonepeOrderSDK(json, (result) => { res.send(result) });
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

exports.checkPhonepePaymentStatus = (req, res) => {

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
                paymentService.checkPhonepePaymentStatus(json, (result) => { res.send(result) });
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