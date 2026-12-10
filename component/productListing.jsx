import { useEffect, useState} from "react";
import { useParams, Link } from "react-router-dom";
export const ProductListing = ()=>{
    let [products, setProducts] = useState([]);   
    let params = useParams();  
   useEffect(() => {
    console.log(params.category);

    if (params.category) {
        fetch(`https://fakestoreapi.com/products/category/${params.category}`)
            .then(response => response.json())
            .then(data => setProducts(data));
    } else {
        fetch("https://fakestoreapi.com/products")
            .then(response => response.json())
            .then(data => setProducts(data));
    }
}, [params.category]);

    return(<>
        <h2>Product Listing</h2>
       <section id="gallary">
        {
            products.map(production=><div>
                <img src={production.image} alt="no image"/>
                <ul>
                    <li>  {ProductListing.title} </li>
                    <li> Price {production.price}</li>
                    <li>Rating {production.rating?.rate}</li>
                    <li><Link to={'/product/${product.id}'}>View Details</Link></li>

                </ul></div>)
        }
           
        
       </section>
    </>)
}