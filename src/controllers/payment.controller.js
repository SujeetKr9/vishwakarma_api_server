var SHA256 = require("crypto-js/sha256");
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

exports.payment = (req, res) => {
    try {
        let is_test = false;
        const salt_key = is_test ? '099eb0cd-02cf-4e2a-8aca-3e6c6aff0399' : 'cd36346b-768a-4224-8f5a-1837f8ece239';

        let plan_id = req.body.id;
        let user_id = req.body.login_user_id;

        const merchant_transaction_id = uuidv4();

        const data = {
            merchantId: is_test ? 'PGTESTPAYUAT' : 'VISHWAKARMONLINE',
            merchantTransactionId: merchant_transaction_id,
            merchantUserId: user_id,
            amount: parseFloat(req.body.offer_price) * 100,
            // amount: parseFloat(1) * 100,
            // redirectUrl: "http://localhost:8102/#/in/check-payment-status/" + plan_id + '/' + merchant_transaction_id,
            redirectUrl: "https://vishwakarmarishtey.com/#/in/check-payment-status/" + plan_id + '/' + merchant_transaction_id,
            redirectMode: 'REDIRECT',
            paymentInstrument: {
                type: 'PAY_PAGE'
            }
        };

        const create_payload = JSON.stringify(data);
        const main_payload = Buffer.from(create_payload).toString('base64');
        const key_index = is_test ? 1 : 1;
        const string = main_payload + '/pg/v1/pay' + salt_key;
        const sha256 = SHA256(string);
        const x_verify_value = sha256 + '###' + key_index;

        
        console.log(data);
        console.log(create_payload);
        console.log(main_payload);
        console.log(key_index);
        console.log(string);
        console.log(sha256);
        console.log(x_verify_value);
   

        const prod_url = "https://api.phonepe.com/apis/hermes/pg/v1/pay";
        const text_url = "https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/pay";
        const options = {
            method: 'POST',
            url: is_test ? text_url : prod_url,
            headers: {
                accept: 'application/json',
                'Content-Type': 'application/json',
                'X-VERIFY': x_verify_value
            },
            data: {
                request: main_payload
            }
        };

        axios.request(options).then(function (response) {
            res.status(200).send({
                response: response.data.data.instrumentResponse.redirectInfo,
                message: 'payment link created successfully.',
                status: true
            })

        })
            .catch(function (error) {
                console.error(error);
                res.status(500).send({
                    error: error,
                    message: 'payment link created failed.',
                    status: false
                })
            });

    }
    catch (error) {
        res.status(500).send({
            message: error.message,
            message: 'payment link created failed.',
            status: false
        })
    }

}



exports.payment_status = (req, res) => {
    // console.log('success', req.params.merchant_transaction_id);
    
    let is_test = false;
    

    const merchant_transaction_id_status = req.params.merchant_transaction_id;
    const merchant_id_status = is_test ? 'PGTESTPAYUAT' : 'VISHWAKARMONLINE';
    const salt_key_status =  is_test ? '099eb0cd-02cf-4e2a-8aca-3e6c6aff0399' : 'cd36346b-768a-4224-8f5a-1837f8ece239';

    const key_index_status = is_test ? 1 : 1;
    
    const string_status =  is_test ? `/pg/v1/status/${merchant_id_status}/${merchant_transaction_id_status}` + salt_key_status : `/v3/transaction/${merchant_id_status}/${merchant_transaction_id_status}/status` + salt_key_status;
    const sha256_status = SHA256(string_status);
    const x_verify_value_status = sha256_status + "###" + key_index_status;



    // Construct the URL
    const prod_url = `https://mercury-t2.phonepe.com/v3/transaction/${merchant_id_status}/${merchant_transaction_id_status}/status`;
    const text_url = `https://api-preprod.phonepe.com/apis/pg-sandbox/pg/v1/status/${merchant_id_status}/${merchant_transaction_id_status}`;

    let check_payment_status_url = is_test ? text_url : prod_url;

    // Send the GET request
    axios.get(check_payment_status_url, {
        headers: {
            'Content-Type': 'application/json',
            'X-VERIFY': x_verify_value_status
        }
    })
    .then(response => {
        // console.log('success -------------------------------------------',response.data);
        
        // Assuming your response object is stored in a variable named response_data
        let response_data = {};
        response_data = response.data;
        
        // Update data as need in front end hybrid app ionic + angular
        let pay_status_data = response_data.data;
        response_data.data.responseCode = pay_status_data.payResponseCode;
        response_data.data.state = pay_status_data.paymentState;
        
        // You can remove the merchantId field like this:
        delete response_data?.data?.merchantId;
    
        res.status(200).send({
            response: response_data,
            status: true
        })
    })
    .catch(error => {
        console.error(error);
         res.status(500).send({
            error: error,
            status: false
        })
    });
    


}