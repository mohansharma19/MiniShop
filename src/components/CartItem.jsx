
import React from 'react';

const CartItem = ({ item, onRemove }) => {
    return (
        <div className="flex items-center justify-between border rounded-xl p-4 shadow-sm mb-4">

            {/* Product Image */}
            <div className="flex items-center gap-4">
                <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                />

                {/* Product Details */}
                <div>
                    <h2 className="font-semibold text-gray-800">
                        {item.title}
                    </h2>

                    <p className="text-blue-600 font-bold mt-2">
                        ${item.price}
                    </p>

                    <p className="text-gray-500 text-sm">
                        Quantity: {item.quantity || 1}
                    </p>
                </div>
            </div>

            {/* Remove Button */}
            <button
                onClick={() => onRemove(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
                Remove
            </button>

        </div>
    );
};

export default CartItem;
