import axios from 'axios';

const instance = axios.create({
  baseURL: 'http://localhost:5000/api', // adjust for production
  headers: {
    'Content-Type': 'application/json',
  },
});

export default instance;
