import axios from 'axios';

const sendMessage = async (data) => {
  try {
    await axios.post('http://localhost:5000/api/contact', data);
    alert("Message sent!");
  } catch (err) {
    console.error(err);
  }
};