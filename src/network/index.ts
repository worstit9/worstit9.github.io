import axios from "axios";
const instance = axios.create({
  baseURL: "https://dev-work.universal-eclipse.org/api",
  timeout: 5000,
});

export default instance;
