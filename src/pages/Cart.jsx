import React from "react";
import CartItem from "../components/CartItem";
import { useCart } from "../context/CartContext";

const Cart = () => {
    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        totalPrice
    } = useCart();

    console.log("Cart Page Items:", cartItems);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">
                Shopping Cart
            </h1>

            {cartItems.length === 0 ? (
                <h2>Your cart is empty!</h2>
            ) : (
                <>
                    {cartItems.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                            onRemove={removeFromCart}
                            onIncrease={increaseQuantity}
                            onDecrease={decreaseQuantity}
                        />
                    ))}

                    <h2 className="text-2xl font-bold mt-6">
                        Total: ${totalPrice.toFixed(2)}
                    </h2>
                </>
            )}
        </div>
    );
};

export default Cart;