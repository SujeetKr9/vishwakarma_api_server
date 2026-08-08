const userQO = require('../qo/user.qo');
const utils = require('../utils');
const date = require('date-and-time');
const request = require("request");

var env = require('dotenv').config();

const paymentQO = require('../qo/phonepe.payment.qo');

const CLIENT_ID = process.env.CLIENT_ID
const CLIENT_VERSION = process.env.CLIENT_VERSION
const CLIENT_SECRET = process.env.CLIENT_SECRET

const { StandardCheckoutClient, Env, MetaInfo, StandardCheckoutPayRequest, CreateSdkOrderRequest } = require('pg-sdk-node');
const { randomUUID } = require('crypto');



const clientId = CLIENT_ID;
const clientSecret = CLIENT_SECRET;
const clientVersion = CLIENT_VERSION;  //insert your client version here
const envPhonepe = Env.PRODUCTION;      //change to Env.SANDBOX; Env.PRODUCTION when you go live

const client = StandardCheckoutClient.getInstance(clientId, clientSecret, clientVersion, envPhonepe);

exports.getPhonePeToken = async (json, callback) => {
    const options = {
        method: "POST",
        url: "https://api.phonepe.com/apis/identity-manager/v1/oauth/token",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded"
        },
        form: {
            client_id: CLIENT_ID,
            client_secret: CLIENT_SECRET,
            client_version: CLIENT_VERSION,
            grant_type: "client_credentials"
        }
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Error fetching PhonePe token:", error);
            return callback({ code: 500, msg: "error", error });
        }

        try {
            const data = JSON.parse(body);
            callback({ code: 200, msg: "success", data });
        } catch (err) {
            console.error("Error parsing response:", err);
            callback({ code: 500, msg: "invalid json", error: err });
        }
    });
}

function generateCustomUUID() {
    const timestamp = Date.now(); // current timestamp in ms
    const randomLetters = Array.from({ length: 6 }, () =>
        String.fromCharCode(97 + Math.floor(Math.random() * 26)) // a-z
    ).join("");
    return `${timestamp}${randomLetters}`;
}

exports.createPhonepeOrder = async (json, callback) => {

    const phonepe_token = json.phonepe_token;
    const amount = json.amount;

    const mid = generateCustomUUID()


    const phonepe_b_token = "O-Bearer " + phonepe_token; // Replace with your actual token


    const options = {
        method: "POST",
        url: "https://api.phonepe.com/apis/pg/checkout/v2/sdk/order",
        headers: {
            "Content-Type": "application/json",
            "Authorization": phonepe_b_token
        },
        body: {
            amount: amount,
            expireAfter: 1200,
            metaInfo: {
                udf1: "additional-information-1",
                udf2: "additional-information-2",
                udf3: "additional-information-3",
                udf4: "additional-information-4",
                udf5: "additional-information-5"
            },
            paymentFlow: {
                type: "PG_CHECKOUT",
                message: "Membership Payment Collection",
                merchantUrls: {
                    redirectUrl: ""
                }
            },
            merchantOrderId: mid
        },
        json: true // Automatically stringifies `body` and parses the response
    };

    request(options, (error, response, body) => {
        if (error) {
            console.error("Error fetching PhonePe order:", error);
            return callback({ code: 500, msg: "error", error });
        }

        // No need to JSON.parse since `json: true` is already set
        callback({ code: 200, msg: "success", "mid": mid, data: body });
    });
}

exports.createPhonepeOrderSDK = async (json, callback) => {

    const merchantOrderId = randomUUID();
    const amount = json.amount;
    const redirectUrl = "https://www.merchant.com/redirect";

    const metaInfo = MetaInfo.builder()
        .udf1("udf1")
        .udf2("udf2")
        .build();

    // const request = StandardCheckoutPayRequest.builder()
    //     .merchantOrderId(merchantOrderId)
    //     .amount(amount)
    //     .redirectUrl(redirectUrl)
    //     .metaInfo(metaInfo)
    //     .build();

    // client.pay(request).then((response) => {
    //     const checkoutPageUrl = response.redirectUrl;
    // })

    const request = CreateSdkOrderRequest.StandardCheckoutBuilder()
        .merchantOrderId(merchantOrderId)
        .amount(amount)
        .redirectUrl(redirectUrl)
        .build();

    client.createSdkOrder(request).then((response) => {
        // console.log("response", response);
        callback({
            code: 200, msg: "success", data:
            {
                "merchantOrderId": merchantOrderId,
                "orderId": response.orderId,
                "token": response.token
            }
        });

    })


}

exports.checkPhonepePaymentStatus = async (json, callback) => {

    const profile_id = json.profile_id;    
    console.log("profile_id", profile_id);
        
    const plan_id = json.plan_id;
    const p_id = json.p_id;
    const order_id = json.order_id;
    const mid = json.merchant_order_id;

    client.getOrderStatus(mid).then(async (response) => {
        const state = response.state;
        console.log("response", response);
        const jsonResString = JSON.stringify(response);

        if (state == "COMPLETED") {
            await paymentQO.updatePaymentQO(order_id, "SUCCESS", jsonResString, p_id, mid).then( async (result1) => {
                // callback({ code: 200, msg: "success", data: response })

                await paymentQO.getPlanData(plan_id).then(async planDetails => {
                    console.log('planDetails', planDetails);

                    await paymentQO.insertUserPlanQO(profile_id, order_id, plan_id, planDetails).then(result => {
                        console.log('insertUserPlanQO', result);

                        callback({ code: 200, msg: "user plan updated successfully", data: response })

                    }).catch(err => {
                        callback({ code: 500, msg: err })
                    })

                }).catch(err => {
                    callback({ code: 500, msg: err })
                })


            }).catch(err => {
                callback({ code: 500, msg: err })
            })
        } else if (state == "FAILED") {
            await paymentQO.updatePaymentQO(order_id, "FAILED", jsonResString, p_id, mid).then(result => {
                callback({ code: 200, msg: "success", data: response })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })
        } else {
            await paymentQO.updatePaymentQO(order_id, "INITIATED", jsonResString, p_id, mid).then(result => {
                callback({ code: 200, msg: "success", data: response })
            }).catch(err => {
                callback({ code: 500, msg: err })
            })
        }


    });


}