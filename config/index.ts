import axios from "axios";

const AXIOS_INSTANCE = axios.create({
    baseURL: "https://api.rawg.io/api",
    params: {
        key: process.env.RAWG_API_KEY,
    },
    headers: {
        "Content-Type": "application/json",
    },
    timeout: 10000,
});

export { AXIOS_INSTANCE };