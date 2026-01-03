import {  useState, } from 'react';
import Navigate from 'react-router-dom';



export default function Login(){

    const [email,setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleClick = ()=>{
        if(email ==="admin@gmail.com" && password === "admin1234"){
            alert("Login successful")
            
        }else if(email === "customer@gmail.com" && password === "customer1234"){
            alert("Login successful")
        }else{
           alert("Wrong email or password") 
        }
    }

    return(
        <div>

       <input type="email" value={email} required placeholder="Enter Email" onChange={e => setEmail(e.target.value)} /> 
       <input type="password" value={password} required placeholder="Enter password" onChange={e => setPassword(e.target.value)} /> 
        <button onClick={handleClick}>Login</button>
        
        </div>
    )
}