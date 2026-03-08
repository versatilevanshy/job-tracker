import { useState } from "react";

function Login() {

  const [user,setUser] = useState({
    email:"",
    password:""
  });

  const handleChange=(e)=>{
    setUser({...user,[e.target.name]:e.target.value})
  }

  const handleSubmit=(e)=>{
    e.preventDefault();
    console.log(user);
    alert("Login attempt");
  }

  return (

    <div className="auth-container">

      <form className="auth-card" onSubmit={handleSubmit}>

        <h2>Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <button type="submit">Login</button>

      </form>

    </div>

  );
}

export default Login;