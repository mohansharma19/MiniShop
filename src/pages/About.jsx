
import React from "react";
import { Store, ShoppingBag, ShieldCheck, Truck } from "lucide-react";

const About = () => {
    return (
        <div className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="max-w-5xl mx-auto">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-gray-800 mb-4">
                        About <span className="text-orange-600">MiniShop</span>
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Welcome to MiniShop! Your one-stop destination
                        for quality products at affordable prices.
                    </p>
                </div>

                {/* About Content */}
                <div className="bg-white rounded-2xl shadow-md p-8 mb-10">
                    <div className="flex justify-center mb-5">
                        <Store size={50} className="text-orange-600" />
                    </div>

                    <h2 className="text-2xl font-bold text-center mb-4">
                        Who We Are
                    </h2>

                    <p className="text-gray-600 text-center leading-7">
                        MiniShop is a simple and user-friendly online
                        shopping platform where customers can explore
                        different products, add their favourite items
                        to the cart, and manage their shopping easily.
                        Our goal is to provide a smooth and convenient
                        shopping experience.
                    </p>
                </div>

                {/* Features */}
                <h2 className="text-2xl font-bold text-center mb-8">
                    Why Choose MiniShop?
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <ShoppingBag size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold text-lg mb-2">Easy Shopping</h3>
                        <p className="text-gray-600 text-sm">
                            Browse products and add your favourites to cart easily.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <ShieldCheck size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold text-lg mb-2">Simple Experience</h3>
                        <p className="text-gray-600 text-sm">
                            Enjoy a clean and user-friendly shopping interface.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <Truck size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold text-lg mb-2">Wide Collection</h3>
                        <p className="text-gray-600 text-sm">
                            Explore different categories of products in one place.
                        </p>
                    </div>
                </div>

                {/* Footer Text */}
                <div className="text-center mt-12">
                    <p className="text-gray-500">
                        Thank you for choosing MiniShop ❤️
                    </p>
                </div>

            </div>
        </div>
    );
};

export default About;

