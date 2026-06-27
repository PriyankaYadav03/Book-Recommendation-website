import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:5000"
});

export const getPopularBooks = async () => {
    const response = await API.get("/popular");
    return response.data;
};

export const recommendBooks = async (bookName) => {

    const response = await API.post("/recommend", {
        book_name: bookName
    });

    return response.data;

};