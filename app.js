

console.log("Hello World");

window.onload=function(){
    this.document.querySelector("button").onclick=Game;

}

/*function Game(){
    
    //now we are calling the API here
    const API_URL=https="//jsonplaceholder.typicode.com/users"
    //javascript doesnt execute fetch function,the web api executes it ,javascrpit send it to web api and web api executes it and than pushes it in a callback queue where we have a event loop and ,sees if the executioanal stack is empty it pushes the function from the callback queue to the executional stack and than javascript executes it.
    //if we console a fetch(url) it will return a promise (pending success or denied)
    //its like web api ne javscrpit ko promise kiya hai ki mai isko execute kardunga 

    console.log(fetch(API_URL));//this will show promise {<pending>}
    //hame ek promise return hua hai toh usmaise hamne .then kar karke uska response console karwaya hai
    //fetch(API_URL).then(res => console.log(res));//then over here is a call back responce
    fetch(API_URL).then(res => res.json())
                  .then(data => console.log(data))
    //this will give another promise because json is also an asynchronous task

    //all this can be done with asyn await as well
    


}*/

async function Game(){

    const API_URL="https://jsonplaceholder.typicode.com/users"
    let response= await fetch(API_URL);
    let data= await response.json();
    console.log(data);  

    let out= '<h2> User Details </h2>' ;


    //printing all the users 
    data.forEach(user => {

         out += `
        <ul class="user-card">
            <li><strong>Name:</strong> ${user.name} </li>
            <li><strong>Email:</strong> ${user.email} </li>
            <li><strong>City:</strong> ${user.address.city} </li>
            <li><strong>Company:</strong> ${user.company.name} </li>
        </ul>
        <hr/>
        `;

        console.log("Name: " + user.name);
        console.log("Email: " + user.email);
        console.log("City: " + user.address.city);
        console.log("Company: " + user.company.name);
        console.log("---------------------------");


    });

     document.getElementById('output').innerHTML = out; 

}