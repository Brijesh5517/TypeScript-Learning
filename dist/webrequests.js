import axios, { Axios } from "axios";
;
const callAPI = async () => {
    try {
        const response = await axios.get("https://jsonplaceholder.typicode.com/todos/1");
        console.log("Todo ", response.data);
    }
    catch (error) {
        if (axios.isAxiosError(error)) {
            console.log("axios error: ", error.message);
        }
    }
};
callAPI();
//# sourceMappingURL=webrequests.js.map