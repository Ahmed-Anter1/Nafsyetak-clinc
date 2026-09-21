const axios = require('axios');
const FormData = require('form-data');

async function test() {
    try {
        console.log('Logging in...');
        const loginRes = await axios.post('http://localhost:5000/api/auth/login', {
            email: 'admin@nafsyetak.com',
            password: 'ChangeThisPassword123!'
        });
        const token = loginRes.data.token;
        console.log('Logged in successfully.');

        const formData = new FormData();
        formData.append('name', 'Repro Test ' + Date.now());
        formData.append('description', 'Repro description');
        formData.append('category', 'individual');
        formData.append('price', '100');
        formData.append('duration', '30');
        formData.append('isActive', 'true');

        console.log('Sending multipart request...');
        const response = await axios.post('http://localhost:5000/api/services', formData, {
            headers: {
                ...formData.getHeaders(),
                Authorization: `Bearer ${token}`
            }
        });
        console.log('Response:', response.data);
    } catch (error) {
        console.error('Error Status:', error.response?.status);
        console.error('Error Data:', JSON.stringify(error.response?.data, null, 2));
    }
}

test();
