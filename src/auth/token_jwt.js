const { sign } = require("jsonwebtoken");
const jwt = require("jsonwebtoken");
require('dotenv').config()


module.exports = {
    create: (data, callBack) => {
        //  console.log("JSON", data);
        //   console.log("JSON", process.env.TOKEN_USER_NAME);
        //   console.log("JSON", process.env.TOKEN_USER_PASSWORD);
        if (data.username == process.env.TOKEN_USER_NAME && data.password == process.env.TOKEN_USER_PASSWORD) {
            // const jsontoken = sign({ result: data }, process.env.SECURE_PASSWORD,  { algorithm: 'RS256'}, {
            //     expiresIn: "6h"
            // });
            // return callBack(null, jsontoken)
            jwt.sign({ result: data }, process.env.SECURE_PASSWORD, function (err, token) {
                return callBack(null, token)
            });
        } else {
            return callBack("Please check username and password")
        }



        // const jsontoken = sign({ result: data }, process.env.SECURE_PASSWORD, {
        //     expiresIn: "1h"
        // });
        //  return callBack(null, jsontoken);
    },

    createToken: (data, callBack) => {
        //  console.log("JSON", data);
        //   console.log("JSON", process.env.TOKEN_USER_NAME);
        //   console.log("JSON", process.env.TOKEN_USER_PASSWORD);
        // const jsontoken = sign({ result: data }, process.env.SECURE_PASSWORD, { algorithm: 'RS256'}, {
        //     expiresIn: "6h"
        // });
        // return callBack(null, jsontoken)
        jwt.sign({ result: data }, process.env.SECURE_PASSWORD, function (err, token) {
            return callBack(null, token)
        });
        // const jsontoken = sign({ result: data }, process.env.SECURE_PASSWORD, {
        //     expiresIn: "1h"
        // });
        //  return callBack(null, jsontoken);
    },

    checkToken: (req, res, next) => {

        let token = req.get("authorization");
        console.log("TOKEN CHECK 2", token);
        if (token) {
            //console.log("TOKEN CHECK 2", process.env.SECURE_PASSWORD);
            // Remove Bearer from string
            token = token.slice(7);
            jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
                if (err) {
                    console.log("TOKEN ERROR", err);
                    return res.json({
                        code: 401,
                        message: "Invalid Token..."
                    });
                } else {
                    req.decoded = decoded;
                //    console.log("TOKEN", decoded.result);
                    next();
                }
            });
        } else {
            return res.json({
                code: 401,
                message: "Access Denied! Unauthorized User"
            });
        }

    },
    checkTokenLogin: (req, res, next) => {

        let token = req.get("authorization");
        //console.log("TOKEN CHECK 2", token);
        if (token) {
            //console.log("TOKEN CHECK 2", process.env.SECURE_PASSWORD);
            // Remove Bearer from string
            token = token.slice(7);
            jwt.verify(token, process.env.SECURE_PASSWORD, (err, decoded) => {
                if (err) {
                    console.log("TOKEN ERROR", err);
                    return res.json({
                        code: 401,
                        message: "Invalid Token..."
                    });
                } else {
                    req.decoded = decoded;
                    console.log("TOKEN 34", decoded.result);
                    next();
                }
            });
        } else {
            return res.json({
                code: 401,
                message: "Access Denied! Unauthorized User"
            });
        }
    }
}