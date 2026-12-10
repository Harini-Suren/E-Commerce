
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {

    const [product, setProduct] = useState(null);
    const params = useParams();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${params.id}`)
            .then(response => response.json())
            .then(data => setProduct(data))
            .catch(error => console.log(error));
    }, [params.id]);

    const addTocart = (product) => {

        const existingItem = cartItems.find(
            item => item.id === product.id
        );

        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ));
        } else {
            setCartItems([
                ...cartItems,
                { ...product, quantity: 1 }
            ]);
        }
    };

    if (!product) {
        return <h2>Loading Product...</h2>;
    }

    return (
        <div className="pdetails">

            <img
                src={product.image}
                alt={product.title}
            />

            <p className="title">{product.title}</p>

            <p>{product.description}</p>

            <p>Price: ${product.price}</p>

            <p>Rating: {product.rating?.rate}</p>

            <p>Count: {product.rating?.count}</p>

            <p>
                <input
                    type="button"
                    value="Add to Cart"
                    onClick={() => addTocart(product)}
                />
            </p>

        </div>
    );
};
