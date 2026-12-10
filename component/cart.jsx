
export function Cart({ cartItems, setCartItems }) {

    // REMOVE PRODUCT
    function removeItem(id) {
        setCartItems(
            cartItems.filter(item => item.id !== id)
        );
    }

    // INCREASE QUANTITY
    function increaseQuantity(id) {
        setCartItems(
            cartItems.map(item =>
                item.id === id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    }

    // DECREASE QUANTITY
    function decreaseQuantity(id) {
        setCartItems(
            cartItems
                .map(item =>
                    item.id === id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter(item => item.quantity > 0)
        );
    }

    // TOTAL PRICE
    const total = cartItems.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (

        <div className="cart">

            <h2>MY SHOPPING CART</h2>

            {cartItems.length === 0 ? (

                <h3>Your Cart is Empty!</h3>

            ) : (

                <>

                    {cartItems.map(item => (

                        <div className="cart-item" key={item.id}>

                            <img
                                src={item.image}
                                alt={item.title}
                                onError={(e) => {
                                    e.target.style.display = "none";
                                }}
                            />

                            <div className="cart-details">

                                <h3>{item.title}</h3>

                                <p>
                                    Price: ${item.price.toFixed(2)}
                                </p>

                                <p>
                                    Quantity: {item.quantity}
                                </p>

                                <div className="quantity-buttons">

                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                    >
                                        +
                                    </button>

                                </div>

                                <p>
                                    Subtotal: $
                                    {(item.price * item.quantity).toFixed(2)}
                                </p>

                                <button
                                    onClick={() => removeItem(item.id)}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                    <div className="cart-total">

                        <h2>
                            Total Amount: ${total.toFixed(2)}
                        </h2>

                    </div>

                </>

            )}

        </div>

    );
}
