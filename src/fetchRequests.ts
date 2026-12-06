interface Todo{
    id:number;
    userid:number;
    title:string;
    completed:boolean
};
const fetchAPI=async function(){
    try {
        const response= await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if(!response.ok){
            throw new Error(`Http error ${response.status}`);
        }
        const data:Todo= await response.json();
        console.log(data)
    } catch (error) {
        
    }
}

const fetchAPI_Promise=async function(){
    const result=await fetch("https://jsonplaceholder.typicode.com/todos/1")
    .then(result=>{
       return result.json();
        
    })
    .then((result:Todo)=>{
        console.log("result ",result);
    })
    .catch(error=>{
        console.log("error in promise: ",error);
    })
    .finally(()=>{
        console.log("Fetch api method was called");
    })
};
fetchAPI();
fetchAPI_Promise()