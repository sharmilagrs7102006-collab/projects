// import React from 'react'
// const Home=()=>{
//     return(
//         <div> 
//             <h3>Welcome to home page</h3>
           
//          </div>
    
//     )
// }
// export default Home


import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <h1>Welcome to ShopEase</h1>
      <h2>Discover Your Favourite Products</h2>
      <p>Shop the latest trends at amazing prices.</p>

      <Link to="/products">
        <button>Shop Now</button>
      </Link>
    </div>
  );
}

export default Home;
