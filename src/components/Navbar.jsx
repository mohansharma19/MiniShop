
import { ShoppingCart, Store } from 'lucide-react';
import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {

    const { totalItems } = useCart();

    return (
        <nav className='bg-white shadow-md px-8 py-4'>
            <div className='max-w-7xl mx-auto flex justify-between items-center'>

                <Link to="/" className='flex items-center gap-2'>
                    <Store size={28} className='text-orange-600' />
                    <h1 className='text-2xl font-bold text-gray-800'>
                        MiniShop
                    </h1>
                </Link>

                {/* Navigation */}
                <div className='flex items-center gap-8'>
                    <Link to='/' className='text-gray-600 hover:text-orange-800'>
                        Home
                    </Link>

                    <Link to='/products' className='text-gray-600 hover:text-orange-800'>
                        Product
                    </Link>

                    <Link to='/about' className='text-gray-600 hover:text-orange-800'>
                        About
                    </Link>
                </div>

                {/* Cart */}
                <Link
                    to="/cart"
                    className='relative flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-300'
                >
                    <ShoppingCart size={20} />
                    Cart

                    {totalItems > 0 && (
                        <span className='absolute -top-3 -right-3 bg-blue-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center'>
                            {totalItems}
                        </span>
                    )}
                </Link>

            </div>
        </nav>
    );
};

export default Navbar;
