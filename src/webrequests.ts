import axios,{ type AxiosResponse } from "axios";


interface Todo{
    id:number;
    userid:number;
    title:string;
    completed:boolean
};
const callAPI= async()=>{
try {
    const response:AxiosResponse<Todo>=await axios.get("https://jsonplaceholder.typicode.com/todos/1");
    console.log("Todo ", response.data)
} catch (error:any) {
    if(axios.isAxiosError(error)){
        console.log("axios error: ", error.message)
    }
    
}
}
callAPI()