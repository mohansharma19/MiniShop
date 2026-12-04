
import React from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";

const Home = () => {
    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero Section */}
            <section className="bg-orange-100 px-6 py-20">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">

                    <div className="md:w-1/2">
                        <p className="text-orange-600 font-semibold mb-3">
                            Welcome to MiniShop
                        </p>

                        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-5">
                            Discover Your
                            <span className="text-orange-600"> Favourite </span>
                            Products
                        </h1>

                        <p className="text-gray-600 mb-8 leading-7">
                            Explore a wide collection of products at
                            affordable prices. Find what you love and
                            enjoy a simple shopping experience.
                        </p>

                        <Link
                            to="/products"
                            className="inline-flex items-center gap-2 bg-orange-600 text-white px-7 py-3 rounded-lg hover:bg-orange-700 transition"
                        >
                            <ShoppingBag size={20} />
                            Shop Now
                        </Link>
                    </div>

                    <div className="md:w-1/2 flex justify-center">
                        <img
                            src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=700"
                            alt="Online Shopping"
                            className="w-full max-w-md rounded-2xl shadow-lg"
                        />
                    </div>

                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-6xl mx-auto px-6 py-16">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
                    Why Shop With Us?
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <ShoppingBag size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold mb-2">Quality Products</h3>
                        <p className="text-gray-500 text-sm">
                            Explore a variety of products.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <Truck size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold mb-2">Easy Shopping</h3>
                        <p className="text-gray-500 text-sm">
                            Shop conveniently from anywhere.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <ShieldCheck size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold mb-2">Secure Experience</h3>
                        <p className="text-gray-500 text-sm">
                            Enjoy a simple shopping interface.
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-sm text-center">
                        <Headphones size={35} className="mx-auto text-orange-600 mb-4" />
                        <h3 className="font-bold mb-2">Customer Support</h3>
                        <p className="text-gray-500 text-sm">
                            We are here to help you.
                        </p>
                    </div>

                </div>
            </section>

            {/* CTA Section */}
            <section className="bg-gray-900 text-white text-center px-6 py-14">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to Start Shopping?
                </h2>

                <p className="text-gray-300 mb-7">
                    Find your favourite products at MiniShop.
                </p>

                <Link
                    to="/products"
                    className="inline-block bg-orange-600 px-7 py-3 rounded-lg hover:bg-orange-700 transition"
                >
                    Explore Products
                </Link>
            </section>

        </div>
    );
};

export default Home;
