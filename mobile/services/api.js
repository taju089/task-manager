import axios from "axios";

const API = axios.create({
  baseURL: "https://game-ascension-schnapps.ngrok-free.dev/api"
});

export const setAuthToken = (token) => {
  API.defaults.headers.common["Authorization"] = token;
};

export default API;