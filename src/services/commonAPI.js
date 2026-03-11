import axios from "axios";

const commonAPI = async (method, url, body = {}, headers = {}) => {
  try {
    const response = await axios({
      method,
      url,
      data: body,
      headers,
    });

    return response;
  } catch (error) {
    console.error("API Error:", error.response || error.message);
    throw error;
  }
};

export default commonAPI;
