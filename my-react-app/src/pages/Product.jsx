// const Info=(props)=>{
//     return(
//         <div>
//             <h1>Mobile Product</h1>
//             <p>
//                 Display: 6.5 inch
//                 RAM: 8GB
//                 Storage: 128GB
//                 Battery: 5000mAh
//                 Price: ₹20,000
//              </p>
//         </div>
//     )
// }
// export default Info



function Products({ addToCart }) {

  const products = [
    {
      id: 1,
      name: "Shoes",
      price: 999,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
      id: 2,
      name: "Watch",
      price: 1499,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
    },
    {
      id: 3,
      name: "Bag",
      price: 799,
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400"
    },
    {
      id: 4,
      name: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    }
  ];

  return (
    <div className="products">

      <h1>Our Products</h1>

      <div className="product-grid">

        {products.map((item) => (

          <div className="product-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button onClick={() => addToCart({
              ...item,
              cartId: Date.now() + Math.random()
            })}>
              Add to Cart
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Products;
