const axios = require('axios');

let authCookie = null;

async function login() {
    const response = await axios.post(
        'https://api.webratech.in:5000/api/auth/login',
        {
            username: 'webratech2021',
            password: 'webratech@2021'
        },
        {
            headers: {
                'Content-Type': 'application/json'
            }
        }
    );

    const cookies = response.headers['set-cookie'];

    if (!cookies || !cookies.length) {
        throw new Error('Login cookie not received');
    }

    authCookie = cookies[0];
    console.log('Logged in successfully');
}

exports.saveContactAsync = async (mobile) => {
    try {
        // Login first time if cookie is missing
        if (!authCookie) {
            await login();
        }

        const payload = {
            projectId: 28,
            mobile: mobile
        };

        const response = await axios.post(
            'https://api.webratech.in:5000/api/contact/save-contact',
            payload,
            {
                headers: {
                    'Content-Type': 'application/json',
                    Cookie: authCookie
                },
                timeout: 10000
            }
        );

        console.log('Contact API Success:', response.data);
        return response.data;

    } catch (err) {
        const error = err.response?.data || {};

        console.error('Contact API Error:', error);

        // If token is invalid, login again and retry once
        if (
            error.message === 'Token Invalid' ||
            error.message === 'Invalid Token' ||
            err.response?.status === 401
        ) {
            try {
                console.log('Token expired. Logging in again...');

                await login();

                const retryResponse = await axios.post(
                    'https://api.webratech.in:5000/api/contact/save-contact',
                    {
                        projectId: 28,
                        mobile: mobile
                    },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                            Cookie: authCookie
                        },
                        timeout: 10000
                    }
                );

                console.log('Retry Success:', retryResponse.data);
                return retryResponse.data;

            } catch (retryErr) {
                console.error(
                    'Retry Failed:',
                    retryErr.response?.data || retryErr.message
                );
            }
        }

        return null;
    }
};