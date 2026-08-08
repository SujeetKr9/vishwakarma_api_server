var express = require('express');
var multer = require('multer');
var path = require("path");
const jwt = require("jsonwebtoken");

const token = require('../src/auth/token_jwt')

const profileController = require('../src/controllers/profile.controller');


var router = express.Router();

// SET STORAGE
var storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // cb(null, '././public/uploads')  // Localhost
     cb(null, '../public/uploads')  // Server
  },
  filename: function (req, file, cb) {
    cb(null, fileNameOk())
  }
})

var fileNameGlobal = "";
var fileNameOk = () => {
  fileNameGlobal = Date.now() + ".jpg"
  return fileNameGlobal;
}

var upload = multer({ storage: storage }).single("file");


router.post("/profile_upload", token.checkToken, (req, res, next) => {
  // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {
  upload(req, res, (err) => {
    if (err) {
      res.send({ code: 500, msg: "Image upload failed" });
    }
    res.send({ code: 200, msg: "Image uploaded successfully", name: fileNameGlobal })
  });
  // } else {
  //   res.send({ code: 401, msg: "Please check authorization!" })
  // }
});

router.post("/profile_update", token.checkToken, (req, res, next) => {
  // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {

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
                const profile_id = decoded.result.profile_id;
                let json = req.body;
                json["profile_id"] = profile_id;
                console.log("NEW JSON", json);

                upload(req, res, (err) => {
                  if (err) {
                    res.send({ code: 500, msg: "Image upload failed" });
                  }
                  profileController.profileUpdate(req.body, fileNameGlobal, (result) => { res.send(result) });
                  // profileController.profileUpdate(req.body, fileNameGlobal, (result) => { res.send(result) });
                  // res.send({ code: 200, msg: "Image uploaded successfully", name: fileNameGlobal })
                });
                
                // next();
            }
        });
    } else {
        return res.json({
            code: 401,
            message: "Access Denied! Unauthorized User"
        });
    }

  // } else {
  //   res.send({ code: 401, msg: "Please check authorization!" })
  // }
});

router.post("/add_profile_picture", token.checkToken, (req, res, next) => {
  // if (req.get('Authorization') == 'S$hfy37493#he@6eh$hf7Fkje@484ukjDWKJ@jk#87$8$87#') {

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
        const profile_id = decoded.result.profile_id;
        let json = req.body;
        json["profile_id"] = profile_id;
        console.log("NEW JSON", json);

        upload(req, res, (err) => {
          if (err) {
            res.send({ code: 500, msg: "Image upload failed" });
          }
          profileController.addProfilePicture(req.body, fileNameGlobal, (result) => { res.send(result) });
          // res.send({ code: 200, msg: "Image uploaded successfully", name: fileNameGlobal })
        });                
        
        // next();
      }
    });
  } else {
    return res.json({
      code: 401,
      message: "Access Denied! Unauthorized User"
    });
  }


  // } else {
  //   res.send({ code: 401, msg: "Please check authorization!" })
  // }
});

module.exports = router;
