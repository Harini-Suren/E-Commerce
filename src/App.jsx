
import { useState, useEffect } from 'react';
import './App.css';

import {
    BrowserRouter,
    Link,
    Route,
    Routes
} from 'react-router-dom';

import { ProductListing } from '../component/productListing';
import { ProductDetails } from '../component/productDetail';
import { Cart } from '../component/cart';
function App() {

    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);

    // FETCH CATEGORIES
    useEffect(() => {

        fetch('https://fakestoreapi.com/products/categories')
            .then(response => response.json())
            .then(data => setCategories(data))
            .catch(error => console.log(error));

    }, []);

    // CART COUNT
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (

        <BrowserRouter>

            {/* HEADER */}

            <header className="main-header">

                <div className="brand">

                    <h1>SUREN OUTLET</h1>

                    <p>
                        LITTLE ELEGANCE GOES A LONG WAY
                    </p>

                </div>

                <Link to="/cart" className="cart-link">

                    🛒 CART

                    <span className="cart-count">
                        {cartCount}
                    </span>

                </Link>

            </header>

            {/* NAVIGATION */}

            <nav className="main-nav">

                <Link to="/">
                    HOME
                </Link>

                <Link to="/">
                    ALL PRODUCTS
                </Link>

                <Link to="/cart">
                    MY CART
                </Link>

            </nav>

            {/* CATEGORY SECTION */}

            <section className="category-section">

                <div className="category-container">

                    {categories.map(category => (

                        <Link
                            key={category}
                            to={`/categories/${category}`}
                            className="category-box"
                        >

                            <span className="category-name">
                                {category.toUpperCase()}
                            </span>

                            <small>
                                EXPLORE COLLECTION →
                            </small>

                        </Link>

                    ))}

                </div>

            </section>

            {/* MAIN CONTENT */}

            <main id="main">

                <Routes>

                    {/* ALL PRODUCTS */}

                    <Route
                        path="/"
                        element={<ProductListing />}
                    />

                    {/* CATEGORY PRODUCTS */}

                    <Route
                        path="/categories/:category"
                        element={<ProductListing />}
                    />

                    {/* PRODUCT DETAILS */}

                    <Route
                        path="/product/:id"
                        element={
                            <ProductDetails
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                    {/* SHOPPING CART */}

                    <Route
                        path="/cart"
                        element={
                            <Cart
                                cartItems={cartItems}
                                setCartItems={setCartItems}
                            />
                        }
                    />

                </Routes>

            </main>

            {/* FOOTER */}

            <footer>

                <h3> SUREN OUTLET</h3>

                <p>
                    TRY ON. SHINE ON.
                </p>

                <p>
                    © 2026 SUREN OUTLET | ALL RIGHTS RESERVED
                </p>

            </footer>

        </BrowserRouter>

    );
}

export default App;
