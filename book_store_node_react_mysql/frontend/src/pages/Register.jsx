import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [data, setData] = useState({});
  const nav = useNavigate();

  const submit = async () => {
    await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify(data)
    });

    alert("Registered!");
    nav("/login");
  };

  return (
    <div className="card">
      <h2>Register</h2>
      <input placeholder="Name" onChange={e=>setData({...data,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setData({...data,email:e.target.value})}/>
      <input type="password" placeholder="Password" onChange={e=>setData({...data,password:e.target.value})}/>
      <button onClick={submit}>Submit</button>
    </div>
  );
}