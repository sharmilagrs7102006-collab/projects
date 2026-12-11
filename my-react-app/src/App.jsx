// // // // //function App()
// // // // {
// // // //   return(
// // // //     <div className="website">
// // // //       <div className="topbar">
// // // //       <div className="contact-info">
// // // //         <img src="\icon\phone-svgrepo-com.svg" alt="phone"></img>
// // // //         <span>+6378673312</span>
// // // //         <img src="\icon\public\email-svgrepo-com (1).svg" alt="email"></img>
// // // //         <span>contact@gmail.com</span>
// // // //       </div>
// // // //       <div className="social-icons">
// // // //         <img src="\icon\public\facebook-svgrepo-com (1).svg"></img>
// // // //         <img src="\icon\public\instagram-svgrepo-com (1).svg"></img>
// // // //         <img scr="\icon\public\github-svgrepo-com (1).svg"></img>
// // // //       </div>
// // // //       </div>
    
// // // //     <nav className="navbar">
// // // //       <div className="logo">
// // // //         Root<span>.</span>
// // // //       </div>
// // // //       <ul>
// // // //         <li><a href="#Home"className="active">HOME</a></li>
// // // //         <li><a href="#about">ABOUT</a></li>
// // // //         <li><a href="#services">SERVICES</a></li>
// // // //         <li><a href="#contact">CONTACT</a></li>
// // // //         </ul>
// // // //     </nav>
   



   
// // // //   );
// // // // //</div>
// // // import React from 'react'
// // // import Product from "./components/Product"

// // // const App = () => {
// // //   return (
// // //     <>
// // //     <Product/>

// // //     </>
// // //   )
// // // }

// // // export default App/






// import{useState}from "react";
// function App(){
//   const[count,setCount]=useState(0);
//   return(
//     <div>
//       <h1>Counter:{count}</h1>
//       <button onClick={()=>setCount(count+1)}>
//         Increment
//           </button>
//           <button onClick={()=>setCount(count-1)}>
//             Decrement
//           </button>
//           <button onClick={()=>setCount(0)}>
//             Reset
//           </button>
//     </div>
//   );
// }
// export default App


// // import React,{useState}from "react";
// // function App(){
// //   const[color,setColor]=useState("white");
// //   return(
// //     <div
// //       style={{backgroundColor:color,padding:"50px"}}>
// //       <h1>color changing application</h1>
// //       <button  onClick={()=>setColor("red")}>RED</button>
// //        <button  onClick={()=>setColor("yellow")}>YELLOW</button>
// //         <button  onClick={()=>setColor("green")}>GREEN</button>

// //     </div>
// //   );
// // }
// // export default App
// import {useState} from "react";
// function App(){
//   const [name,setName]=usestate();
//   return(
//     <div>
//       <h2>onChange example </h2>
//       <input type="text"onChange={(e)=>{setName(e.target.value)}}
//       placeholder="Enter your name:"/>
//       <h3>hello{name}</h3>
//     </div>
//   )
// }
// export default App


// import { useState } from "react";

// function App() {

//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//    const [gender, setGender] = useState("");
//   const [phone, setPhone] = useState("");

//   return (
//     <div>
//       <h2>Registration Form</h2>
//       <label>Name:</label>
//       <input type="text"onChange={(e) => setName(e.target.value)}
//         placeholder="Enter your name:"/>

//       <br /><br />

//       <label>Email:</label>
//       <input type="email"onChange={(e) => setEmail(e.target.value)}
//         placeholder="Enter your email:"/>

//       <br /><br />

//       <label>Password:</label>
//       <input type="password"onChange={(e) => setPassword(e.target.value)}
//         placeholder="Enter your password:"/>

//       <br /><br />
//       <label>Gender:</label>
//       <input type="text"onChange={(e)=>setGender(e.target.value)}
//       placeholder="Enter your Gender:"/>
//       <br/><br/>

//       <label>Phone:</label>
//       <input  type="tel" onChange={(e) => setPhone(e.target.value)}
//         placeholder="Enter your phone number:"/>

//       <p>Name: {name}</p>
//       <p>Email: {email}</p>
//       <p>Password: {password}</p>
//       <p>Gender:{gender}</p>
//       <p>Phone: {phone}</p>

//     </div>
//   );
// }

// export default App;


// function App() {
//   return (
//     <div className="website">

//       {/* Top Contact Bar */}
//       <div className="topbar">
//         <div className="contact-info">
//           <span>☎ +213 (0) 123 456 789</span>
//           <span>✉ contact@email.com</span>
//         </div>

//         <div className="social-icons">
//           <span>f</span>
//           <span>♥</span>
//           <span>◎</span>
//           <span>◉</span>
//         </div>
//       </div>

//       {/* Navigation Bar */}
//       <nav className="navbar">

//         <div className="logo">
//           Root<span>.</span>
//         </div>

//         <ul>
//           <li><a href="#home" className="active">HOME</a></li>
//           <li><a href="#about">ABOUT</a></li>
//           <li><a href="#services">SERVICES</a></li>
//           <li><a href="#blog">BLOG</a></li>
//           <li><a href="#contact">CONTACT</a></li>
//         </ul>

//       </nav>

//       {/* Welcome Section */}
//       <section className="hero" id="home">

//         <div className="hero-content">

//           <h1>WELCOME</h1>

//           <p>
//             Lorem ipsum dolor sit amet consectetur adipisicing elit.
//             Maiores laborum minus molestiae.
//           </p>

//           <div className="buttons">

//             <button
//               className="learn-btn"
//               onClick={() =>
//                 document.getElementById("about").scrollIntoView({
//                   behavior: "smooth"
//                 })
//               }
//             >
//               Learn More
//             </button>

//             <button
//               className="contact-btn"
//               onClick={() => alert("Thank you for contacting us!")}
//             >
//               Contact Us
//             </button>

//           </div>

//         </div>

//       </section>

//       {/* Our Company Section */}
//       <section className="company" id="about">

//         <h2>
//           <span>Our</span> Company
//         </h2>

//         <div className="underline"></div>

//         <p>
//           Individualized quality care that meets the total needs
//           of the patient Individualized quality care that
//           meets the total.
//         </p>

//       </section>

//       <footer>
//         © {new Date().getFullYear()} Root. All Rights Reserved.
//       </footer>

//     </div>
//   );
// }

// export default App;


//  ``function App(){
//   function handleSubmit(e){
//     e.preventDefault();
//     alert("form submitted sucessfully");
//   }
//   return(
//     <form onSubmit={handleSubmit}>
//       <input type="text"placeholder="enter name"/>
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default App;

// import React,{useState,useEffect}from "react";
// function App(){
//   const[count,setCount]=useState(0);
//   useEffect(()=>{
//       document.title="Count:"+count;


//       },[count]);
//       return(
//         <div>
//           <h2>Count:{count}</h2>
//           <button onClick={()=>setCount(count+1)}>
//             Click Me
//           </button>
//         </div>
//       );
//   }
// export default App;


// import React,{useState,useEffect}from "react";
// function App(){
//   const[count,setCount]=useState(0);
//   useEffect(()=>{
//       document.title="Count:"+count;


//       },[count]);
//       return(
//         <div>
//           <img src="\images\Black100ml1100x11007.webp" alt="perfume" ></img>
//           <h2>Count:{count}</h2>
//           <button onClick={()=>setCount(count+1)}>
//             Add
//           </button>
//         </div>
        
//       );
     
//   }
// export default App;





// //product
// import React, { useState, useEffect } from "react";

// function App() {

//   const products = [
//     {
//       id: 1,
//       name: "Perfume",
//       price: 500,
//       image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=400"
//     },
//     {
//       id: 2,
//       name: "Headphones",
//       price: 1200,
//       image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
//     },
//     {
//       id: 3,
//       name: "Watch",
//       price: 2000,
//       image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
//     }
//   ];

//   const [quantities, setQuantities] = useState({});

//   const [cartCount, setCartCount] = useState(0);

//   // Calculate total cart quantity
//   useEffect(() => {
//     const total = Object.values(quantities).reduce(
//       (sum, quantity) => sum + quantity, 0
//     );

//     setCartCount(total);

//   }, [quantities]);

//   // Add Product
//   const addProduct = (id) => {
//     setQuantities(prev => ({
//       ...prev,
//       [id]: 1
//     }));
//   };

  
//   const increment = (id) => {
//     setQuantities(prev => ({
//       ...prev,
//       [id]: prev[id] + 1
//     }));
//   };

//   // Decrement
//   const decrement = (id) => {
//     setQuantities(prev => {
//       const newQty = { ...prev };

//       if (newQty[id] === 1) {
//         delete newQty[id];
//       } else {
//         newQty[id] -= 1;
//       }

//       return newQty;
//     });
//   };

//   return (
//     <div style={{ padding: "30px" }}>

//       <h1 style={{ textAlign: "center" }}>
//         My Shopping Store
//       </h1>

//       <div style={{
//         display: "flex",
//         justifyContent: "space-between",
//         alignItems: "center"
//       }}>

        

//         <h2>Cart: {cartCount}</h2>

//       </div>

//       <div style={{
//         display: "flex",
//         gap: "25px",
//         flexWrap: "wrap"
//       }}>

//         {products.map((product) => (

//           <div key={product.id} style={{
//             width: "250px",
//             border: "1px solid #ddd",
//             borderRadius: "12px",
//             padding: "15px",
//             textAlign: "center"
//           }}>

//             <img
//               src={product.image}
//               alt={product.name}
//               style={{
//                 width: "100%",
//                 height: "200px",
//                 objectFit: "cover",
//                 borderRadius: "10px"
//               }}
//             />

//             <h2>{product.name}</h2>

//             <h3 style={{ color: "#777" }}>
//               ₹{product.price}
//             </h3>

//             {quantities[product.id] ? (

//               <div style={{
//                 display: "flex",
//                 justifyContent: "center",
//                 alignItems: "center",
//                 gap: "20px",
//                 marginTop: "20px"
//               }}>

//                 <button onClick={() => decrement(product.id)}>
//                   -
//                 </button>

//                 <h3>{quantities[product.id]}</h3>

//                 <button onClick={() => increment(product.id)}>
//                   +
//                 </button>

//               </div>

//             ) : (

//               <button
//                 onClick={() => addProduct(product.id)}
//                 style={{
//                   padding: "8px 25px",
//                   backgroundColor: "#222",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "5px",
//                   cursor: "pointer"
//                 }}
//               >
//                 Add
//               </button>

//             )}

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// }

// export default App;


//conditional rendering
// function App(){
//   const isLoggedIn=true                   ;
//   if(isLoggedIn){
//     return<h2>Welcome User</h2>
//   }else{
//     return<h2>Please Login</h2>
//   }
// }
// export default App;

// task:student mark

// import React, { useState } from "react";

// function App() {

//   const [mark, setMark] = useState("");
//   const [studentMark, setStudentMark] = useState(null);

//   const checkResult = () => {
//     setStudentMark(mark);
//   };

//   if (studentMark !== null) {

//     if (studentMark >= 90) {
//       return (
//         <>
//           <h2>Student Mark: {studentMark}</h2>
//           <h2>Grade A</h2>
//         </>
//       );
//     }
//     else if (studentMark >= 75) {
//       return (
//         <>
//           <h2>Student Mark: {studentMark}</h2>
//           <h2>Grade B</h2>
//         </>
//       );
//     }
//     else if (studentMark >= 50) {
//       return (
//         <>
//           <h2>Student Mark: {studentMark}</h2>
//           <h2>Grade C</h2>
//         </>
//       );
//     }
//     else {
//       return (
//         <>
//           <h2>Student Mark: {studentMark}</h2>
//           <h2>Fail</h2>
//         </>
//       );
//     }
//   }

//   return (
//     <div>
//       <h1>Student Result</h1>

//       <input
//         type="number"
//         placeholder="Enter Student Mark"
//         value={mark}
//         onChange={(e) => setMark(e.target.value)}
//       />

//       <button onClick={checkResult}>
//         Submit
//       </button>
//     </div>
//   );
// }

// export default App;


// task:shopping

// import React, { useState } from "react";

// function App() {

//   const [amount, setAmount] = useState("");
//   const [price, setPrice] = useState(null);

//   const checkDiscount = () => {
//     setPrice(amount);
//   };

//   if (price !== null) {

//     if (price >= 5000) {
//       return (
//         <>
//           <h2>Shopping Amount: ₹{price}</h2>
//           <h2>20% Discount</h2>
//           <h2>Final Amount: ₹{price - price * 0.20}</h2>
//         </>
//       );
//     }

//     else if (price >= 3000) {
//       return (
//         <>
//           <h2>Shopping Amount: ₹{price}</h2>
//           <h2>10% Discount</h2>
//           <h2>Final Amount: ₹{price - price * 0.10}</h2>
//         </>
//       );
//     }

//     else if (price >= 1000) {
//       return (
//         <>
//           <h2>Shopping Amount: ₹{price}</h2>
//           <h2>5% Discount</h2>
//           <h2>Final Amount: ₹{price - price * 0.05}</h2>
//         </>
//       );
//     }

//     else {
//       return (
//         <>
//           <h2>Shopping Amount: ₹{price}</h2>
//           <h2>No Discount</h2>
//           <h2>Final Amount: ₹{price}</h2>
//         </>
//       );
//     }
//   }

//   return (
//     <div>
//       <h1>Shopping Discount</h1>

//       <input
//         type="number"
//         placeholder="Enter Shopping Amount"
//         value={amount}
//         onChange={(e) => setAmount(e.target.value)}
//       />

//       <button onClick={checkDiscount}>
//         Check Discount
//       </button>
//     </div>
//   );
// }

// export default App;



//  task:password checker
// import React, { useState } from "react";

// function App() {

//   const [password, setPassword] = useState("");
//   const [result, setResult] = useState("");

//   const checkPassword = () => {

//     if (
//       password.length >= 8 &&
//       /[A-Z]/.test(password) &&
//       /[a-z]/.test(password) &&
//       /[0-9]/.test(password) &&
//       /[!@#$%^&*]/.test(password)
//     ) {
//       setResult("Strong Password");
//     }
//     else {
//       setResult("Weak Password");
//     }

//   };

//   return (
//     <div>

//       <h1>Password Checker</h1>

//       <input
//         type="password"
//         placeholder="Enter Your Password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//       />

//       <button onClick={checkPassword}>
//         Check Password
//       </button>

//       <h2>{result}</h2>

//     </div>
//   );
// }

// export default App;



// import {
//   BrowserRouter,
//   Routes,
//   Route,
//   Link
// } from "react-router-dom";

// import HOME from "./components/Home";
// import ABOUT from "./components/About";
// import CONTACT from "./components/Contact";
// import LOGIN from "./components/Login";

// function App() {
//   return (
//     <BrowserRouter>

//       <nav>
//         <Link to="/home">Home</Link> |
//         <Link to="/about">About</Link> |
//         <Link to="/contact">Contact</Link> |
//         <Link to="/login">Login</Link>
//       </nav>

//       <Routes>

//         <Route path="/home" element={<HOME />} />

//         <Route path="/about" element={<ABOUT />} />

//         <Route path="/contact" element={<CONTACT />} />

//         <Route path="/login" element={<LOGIN />} />

//       </Routes>

//     </BrowserRouter>
//   );
// }

// export default App;





import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Home from "./pages/Home";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Login from "./pages/Login";

import "./App.css";

function App() {

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (product) => {

    const newProduct = {
      ...product,
      cartId: Date.now()
    };

    setCartItems((prev) => [...prev, newProduct]);

    alert(product.name + " added to cart!");
  };

  const removeFromCart = (id) => {

    setCartItems((prev) =>
      prev.filter((item) => item.cartId !== id)
    );

  };

  return (
    <BrowserRouter>

      {/* Navigation Bar */}
      <nav className="navbar">

        <h2>ShopEase</h2>

        <div className="nav-links">

          <Link to="/">Home</Link>

          <Link to="/products">Products</Link>

          <Link to="/cart">
            Cart ({cartItems.length})
          </Link>

          <Link to="/login">Login</Link>

        </div>

      </nav>

      {/* Routes */}
      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/products"
          element={<Product addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cartItems={cartItems}
              removeFromCart={removeFromCart}
            />
          }
        />

        <Route path="/login" element={<Login />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
