import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { ShoppingCart, Heart } from 'lucide-react';
import { cn } from '../utils/cn';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import toast from 'react-hot-toast';

const ProductDetail = () => {
  const { id } = useParams();

  const [selectedImage, setSelectedImage] = useState('');
  const dispatch = useDispatch();
  
  const product = products.find(p => p.id === parseInt(id || ''));

  useEffect(() => {
    if (product?.image) {
      setSelectedImage(product.image);
    }
  }, [product?.image]);

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity: 1 }));
    toast.success(`${product.title} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div>
          <img src={selectedImage} alt={product.title} className="w-full h-96 object-cover rounded-3xl shadow-2xl mb-6" />
          <div className="flex gap-4">
            <img src={product.image} alt={product.title} onClick={() => setSelectedImage(product.image)} className="w-20 h-20 object-cover rounded-xl cursor-pointer hover:ring-2 hover:ring-blue-500" />
            {/* More thumbnails */}
          </div>
        </div>
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={cn("w-6 h-6", i < Math.floor(product.rating) ? "bg-yellow-400 rounded-full" : "bg-gray-300 rounded-full")} />
              ))}
            </div>
            <span className="text-lg text-gray-600">({product.reviews} reviews)</span>
          </div>
          <div className="text-5xl font-bold text-primary mb-8">${product.price}</div>
          
          <div className="mb-8">
            <h3 className="font-bold text-xl mb-4">Specifications</h3>
            <ul className="space-y-2 text-lg">
              {Object.entries(product.specs).map(([key, value]) => (
                <li key={key} className="flex justify-between">
                  <span>{key.toUpperCase()}</span>
                  <span className="font-semibold">{value}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button onClick={handleAddToCart} className="btn-primary flex-1 flex items-center justify-center gap-2 text-lg py-4">
              <ShoppingCart className="w-6 h-6" />
              Add to Cart
            </button>
            <button className="px-8 py-4 border-2 border-gray-200 rounded-2xl hover:bg-gray-50 transition-all duration-300 hover:shadow-md flex items-center gap-2">
              <Heart className="w-6 h-6" />
              Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
