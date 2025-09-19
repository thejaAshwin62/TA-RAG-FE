import axios from "axios";

const BASE_URL = process.env.REACT_APP_BASE_URL;

const customFetch = axios.create({
  baseURL: BASE_URL + "/api/v1",
});
export default customFetch;
