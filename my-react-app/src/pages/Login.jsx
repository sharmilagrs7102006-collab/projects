// import React from 'react'
// const Login=()=>{
//     return(
//         <div> 
//             <h3>Welcome to Login page</h3>
           
//          </div>
    
//     )
// }
// export default Login


function Login() {
  return (
    <div className="login">
      <h1>Login</h1>

      <form>
        <input type="email" placeholder="Enter Email" required />
        <input type="password" placeholder="Enter Password" required />
        <button type="submit">Login</button>
      </form>

      <p>Don't have an account? Sign Up</p>
    </div>
  );
}

export default Login;
