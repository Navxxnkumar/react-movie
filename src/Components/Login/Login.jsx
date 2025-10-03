// import React from 'react'
// import './Login.css'
// import Logo from '../../Assets/logo.png'
// const Login = () => {
//   return (
//     <div className='login-page'>
//       <header>
//         <img src={Logo} alt="" className='logo' />
//       </header>
//       <section>
//         <div className='login-body'>
//           <form action="" className='form'>
//             <h3>Login</h3>
//            <div>
//              <label htmlFor="UserName">USERNAME</label><br />
//             <input type="text" placeholder='Username'  required />
//            </div>
//             <div>
//               <label htmlFor="UserPassword">UserPassword</label><br />
//             <input type="password" placeholder='UserPassword'  required />
//             </div>
//             <button type='submit'>Login</button>
//           </form>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Login


// import React, { useState } from 'react'
// import './Login.css'
// import Logo from '../../Assets/logo.png'

// const Login = () => {
//   const [formData, setFormData] = useState({
//     username: "",
//     password: ""
//   });

//   const [errors, setErrors] = useState({});

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//     setErrors({ ...errors, [e.target.name]: "" }); 
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     let newErrors = {};
//     if (!formData.username.trim()) {
//       newErrors.username = "Username is required";
//     }
//     if (!formData.password) {
//       newErrors.password = "Password is required";
//     } else if (formData.password.length < 6) {
//       newErrors.password = "Password must be at least 6 characters";
//     }

//     if (Object.keys(newErrors).length > 0) {
//       setErrors(newErrors);
//     } else {
//       setErrors({});
//       console.log("Login Successful ✅", formData);
//       alert("Login Successful ✅");
//       // here you can navigate to another page
//     }
//   };

//   return (
//     <div className='login-page'>
//       <header>
//         <img src={Logo} alt="" className='logo' />
//       </header>
//       <section>
//         <div className='login-body'>
//           <form className='form' onSubmit={handleSubmit}>
//             <h3>Login</h3>

//             <div>
//               <label htmlFor="username">USERNAME</label><br />
//               <input
//                 type="text"
//                 name="username"
//                 placeholder='Username'
//                 value={formData.username}
//                 onChange={handleChange}
//               />
//               {errors.username && <p style={{ color: "red" }}>{errors.username}</p>}
//             </div>

//             <div>
//               <label htmlFor="password">PASSWORD</label><br />
//               <input
//                 type="password"
//                 name="password"
//                 placeholder='Password'
//                 value={formData.password}
//                 onChange={handleChange}
//               />
//               {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
//             </div>

//             <button type='submit'>Login</button>
//           </form>
//         </div>
//       </section>
//     </div>
//   )
// }

// export default Login

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import './Login.css'
import Logo from '../../Assets/logo.png'

const Login = () => {
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });

  const [error, setError] = useState("");
  const navigate = useNavigate()

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(""); // clear error while typing
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.username === "saira" && formData.password === "princess@9") {
      navigate('/home');
    } else {
      setError(" Invalid Username or Password");
    }
  };

  return (
    <div className='login-page'>
      <header>
        <img src={Logo} alt="" className='logo' />
      </header>
      <section>
        <div className='login-body'>
          <form className='form' onSubmit={handleSubmit}>
            <h3>Log In</h3>

            <div>
              <label htmlFor="username">USERNAME</label><br />
              <input
                type="text"
                name="username"
                placeholder='Username'
                value={formData.username}
                onChange={handleChange}
              />
            </div>

            <div>
              <label htmlFor="password">PASSWORD</label><br />
              <input
                type="password"
                name="password"
                placeholder='Password'
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {error && <p style={{ color: "red" }}>{error}</p>}

            <button type='submit'>Log-In</button>
          </form>
        </div>
      </section>
    </div>
  )
}

export default Login
