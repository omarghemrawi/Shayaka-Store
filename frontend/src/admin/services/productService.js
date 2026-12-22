import axios from "axios";

/* global process */
const API_URL = process.env.REACT_APP_API_URL;

export const addProduct = async (productData) => {
  const response = await axios.post(`${API_URL}/products`, productData);
  return response.data;
};
