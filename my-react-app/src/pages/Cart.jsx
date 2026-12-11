

function Cart({ cartItems, removeFromCart }) {

  const total = cartItems.reduce(
    (sum, item) => sum + item.price,
    0
  );

  return (
    <div className="cart">

      <h1>My Shopping Cart</h1>

      {cartItems.length === 0 ? (

        <p>Your cart is empty!</p>

      ) : (

        <div>

          {cartItems.map((item) => (

            <div className="cart-item" key={item.cartId}>

              <img src={item.image} alt={item.name} />

              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>

                <button onClick={() => removeFromCart(item.cartId)}>
                  Remove
                </button>
              </div>

            </div>

          ))}

          <h2>Total: ₹{total}</h2>

        </div>

      )}

    </div>
  );
}

export default Cart;
