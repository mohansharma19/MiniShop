
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Cart Context
    const { addToCart } = useCart();
  

    // using useEffects 
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(
                    "https://fakestoreapi.com/products"
                );

                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return <h2 className="text-center mt-10">Loading...</h2>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Our Products
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                {products.map((product) => (
                    <div
                        key={product.id}
                        className="border rounded-xl p-4 shadow-sm hover:shadow-lg"
                    >
                        <img
                            src={product.image}
                            alt={product.title}
                            className="h-40 w-full object-contain"
                        />

                        <h2 className="font-semibold mt-4 line-clamp-2">
                            {product.title}
                        </h2>

                        <p className="text-blue-600 font-bold mt-2">
                            ${product.price}
                        </p>

                        <button
                            onClick={() => addToCart(product)}
                            className="bg-blue-600 text-white w-full py-2 rounded-lg mt-4"
                        >
                            Add to Cart
                        </button>
                    </div>
                ))}

            </div>
        </div>
    );
}

export default Products;
