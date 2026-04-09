import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Search, Filter, X } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { cn } from '../utils/cn';
import { addToCart } from '../store/cartSlice';

const ProductCard = ({ product, onAddToCart }) => (
<Link to={`/products/${product.id}`} className="group">
    <div className="glass-card p-6 hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2 rounded-3xl overflow-hidden">
      <div className="w-full h-48 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl mb-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
        <img src={product.image} alt={product.title} className="w-32 h-32 object-cover rounded-xl shadow-lg" />
      </div>
      <h3 className="font-semibold text-xl mb-2 line-clamp-2">{product.title}</h3>
      <div className="flex items-center gap-1 mb-3">
        <div className="flex gap-0.5">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className={cn("w-5 h-5", i < Math.floor(product.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300")} />
          ))}
        </div>
        <span className="text-sm text-gray-500">({product.reviews})</span>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-2xl font-bold text-gray-900">${product.price}</span>
        <button onClick={(e) => { e.preventDefault(); onAddToCart(product); }} className="btn-primary flex items-center">
          <ShoppingCart className="w-5 h-5 mr-2" />
          Add to Cart
        </button>
      </div>
    </div>
  </Link>
);

const Products = () => {
const dispatch = useDispatch();
  // cartItems not used, but keep selector for future
  const cartItems = useSelector((state) => state.cart.items);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Compute filtered and sorted products
  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'reviews':
        return b.reviews - a.reviews;
      default:
        return 0;
    }
  });

  const handleAddToCart = (product) => {
    dispatch(addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image,
      quantity: 1
    }));
  };

  const categoryCounts = categories.reduce((acc, cat) => {
    acc[cat.slug] = products.filter(p => p.category === cat.slug).length;
    return acc;
  }, { all: products.length });

  return (
    <div className="container mx-auto px-4 py-12 min-h-screen">
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-3 mb-8 pb-6 border-b border-gray-200">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.slug)}
            className={cn(
              "px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center gap-2",
              selectedCategory === cat.slug
                ? "glass-card shadow-card-hover bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg"
                : "glass-card hover:shadow-card-hover border border-gray-200"
            )}
          >
            <img src={cat.image} alt={cat.name} className="w-6 h-6 rounded-lg object-cover" />
            {cat.name} ({categoryCounts[cat.slug]})
          </button>
        ))}
        <button
          onClick={() => setSelectedCategory('all')}
          className={cn(
            "px-6 py-3 rounded-2xl font-medium transition-all duration-300 flex items-center gap-2 glass-card",
            selectedCategory === 'all' ? "shadow-card-hover bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg" : "border border-gray-200 hover:shadow-card-hover"
          )}
        >
          All ({categoryCounts.all})
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col lg:flex-row gap-4 mb-8">
        <div className="flex-1 flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Search products..."
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
        <div className="flex gap-2">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500"
          >
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Best Rated</option>
            <option value="reviews">Most Reviewed</option>
          </select>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-3 glass-card rounded-xl"
          >
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`lg:w-64 space-y-6 lg:block ${sidebarOpen ? 'block' : 'hidden'}`}>
          <div className="glass-card p-6 rounded-3xl">
            <h3 className="font-bold text-xl mb-4 flex items-center gap-2">
              <Filter className="w-6 h-6" />
              Categories
            </h3>
            <div className="space-y-3">
              <label className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 cursor-pointer group">
                <input
                  type="checkbox"
                  checked={selectedCategory === 'all'}
                  onChange={() => setSelectedCategory('all')}
                  className="w-5 h-5 rounded text-blue-500 focus:ring-blue-500"
                />
                <span className="font-medium group-hover:text-blue-600">All Products ({categoryCounts.all})</span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center gap-3 p-3 rounded-2xl hover:bg-gray-50 cursor-pointer group">
                  <input
                    type="radio"
                    name="category"
                    value={cat.slug}
                    checked={selectedCategory === cat.slug}
                    onChange={() => setSelectedCategory(cat.slug)}
                    className="w-5 h-5 rounded text-blue-500 focus:ring-blue-500"
                  />
                  <span className="font-medium group-hover:text-blue-600">{cat.name} ({categoryCounts[cat.slug]})</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <main className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <Search className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-2">No products found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;

