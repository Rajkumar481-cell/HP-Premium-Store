import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ShoppingCart, Star, Clock, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { cn } from '../utils/cn';

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      title: "Spectre x360",
      subtitle: "The Ultimate 2-in-1 Laptop",
      desc: "Revolutionary AI-powered convertible with OLED display",
      cta: "Shop Now",
      image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=1200&ixlib=rb-4.0.3",
      gradient: "from-primary to-purple-600"
    },
    {
      title: "OMEN Gaming",
      subtitle: "Unleash Maximum Performance",
      desc: "RTX 4080 laptops with liquid metal cooling",
      cta: "Explore Gaming",
      image: "https://images.unsplash.com/photo-1593642702821-c8da6771f0c6?w=1200",
      gradient: "from-orange-500 to-red-600"
    },
    {
      title: "Back to Office Sale",
      subtitle: "Up to 40% Off Business Laptops",
      desc: "EliteBook series with enterprise security",
      cta: "Shop Business",
      image: "https://images.unsplash.com/photo-1583364980996-39becb4f1794?w=1200",
      gradient: "from-emerald-500 to-teal-600"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[90vh] md:h-[85vh] overflow-hidden rounded-3xl mt-4 -mb-24 z-10 mx-4 md:mx-8 relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
          <img 
            src={slides[currentSlide].image} 
            alt={slides[currentSlide].title}
            className="w-full h-full object-cover"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${slides[currentSlide].gradient} opacity-90`} />
          
          <div className="absolute inset-0 flex items-center justify-center text-center text-white px-8 max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight drop-shadow-2xl">
                {slides[currentSlide].title}
              </h1>
              <h2 className="text-2xl md:text-3xl mb-6 opacity-95 drop-shadow-lg">
                {slides[currentSlide].subtitle}
              </h2>
              <p className="text-xl md:text-2xl mb-12 max-w-2xl mx-auto opacity-90 drop-shadow-lg leading-relaxed">
                {slides[currentSlide].desc}
              </p>
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className="inline-flex gap-4"
              >
                <Link 
                  to="/products"
                  className="btn-primary text-xl py-8 px-12 shadow-2xl text-lg"
                >
                  {slides[currentSlide].cta}
                </Link>
                <Link 
                  to="/products"
                  className="px-12 py-8 border-2 border-white/50 backdrop-blur-sm text-white font-semibold rounded-3xl hover:bg-white/20 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
                >
                  Learn More
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <motion.button
            key={index}
            className={cn(
              "w-3 h-3 rounded-full",
              currentSlide === index ? "bg-white w-8" : "bg-white/60"
            )}
            onClick={() => setCurrentSlide(index)}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          />
        ))}
      </div>

      {/* Arrows */}
      <button className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-2xl text-white transition-all duration-300 hover:shadow-xl">
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-2xl text-white transition-all duration-300 hover:shadow-xl">
        <ChevronRight className="w-8 h-8" />
      </button>
    </section>
  );
};

const CategoryCard = ({ category }) => (
  <Link to={`/categories/${category.slug}`} className="group">
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-card overflow-hidden rounded-3xl shadow-xl relative h-80"
    >
      <img 
        src={category.image} 
        alt={category.name}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
      <div className="absolute bottom-8 left-8 right-8">
        <h3 className="text-3xl font-bold text-white mb-2 drop-shadow-2xl">{category.name}</h3>
        <p className="text-white/90 text-lg drop-shadow-lg">{category.description}</p>
        <p className="text-white/70 mt-2">{category.count} products</p>
      </div>
    </motion.div>
  </Link>
);

const ProductGrid = ({ title, products, className = "" }) => (
  <motion.section 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className={cn("py-20", className)}
  >
    <div className="container mx-auto px-4">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-6">
          {title}
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Discover our premium HP collection</p>
      </motion.div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.slice(0, 8).map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Link to={`/products/${product.id}`}>
              <div className="glass-card group p-8 h-full hover:shadow-card-hover hover:-translate-y-4 transition-all duration-500 rounded-3xl overflow-hidden hover:bg-gradient-to-br hover:from-primary/5">
                <div className="w-full h-52 md:h-48 lg:h-52 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 rounded-3xl mb-6 overflow-hidden group-hover:bg-gradient-to-br group-hover:from-blue-400 group-hover:to-purple-500 group-hover:scale-105 transition-all duration-700 mx-auto flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={product.title}
                    className="w-32 h-32 object-contain rounded-2xl shadow-xl" 
                  />
                </div>
                <h3 className="font-bold text-xl mb-3 line-clamp-2 group-hover:text-primary transition-colors">{product.title}</h3>
                <div className="flex items-center gap-2 mb-6 opacity-80">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-5 h-5 bg-yellow-400 rounded-full" />
                    ))}
                  </div>
                  <span>({product.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-primary">${product.price}</span>
                  <button className="btn-primary px-8 py-3 text-sm flex items-center gap-2 hover:shadow-card-hover">
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </motion.section>
);

const TestimonialCard = ({ testimonial, index }) => (
  <motion.div
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.02 }}
  >
    <div className="glass-card p-10 rounded-3xl text-center relative max-w-md mx-auto">
      <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
        <Quote className="w-10 h-10 text-white" />
      </div>
      <p className="text-xl mb-8 italic leading-relaxed text-gray-700">"{testimonial.quote}"</p>
      <div className="flex items-center gap-4 justify-center">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-blue-700 rounded-3xl flex items-center justify-center text-white font-semibold text-xl">
          {testimonial.initials}
        </div>
        <div>
          <h4 className="font-bold text-xl">{testimonial.name}</h4>
          <p className="text-gray-600">{testimonial.role}</p>
        </div>
      </div>
    </div>
  </motion.div>
);

const Home = () => {
  const testimonials = [
    { quote: "Transformed my workflow with the Spectre x360!", name: "Sarah Chen", role: "Creative Director", initials: "SC" },
    { quote: "Best gaming laptop purchase ever!", name: "Mike Rodriguez", role: "Game Developer", initials: "MR" },
    { quote: "Perfect for enterprise needs", name: "David Kim", role: "CTO", initials: "DK" }
  ];

  return (
    <>
      <HeroCarousel />
      
      {/* Categories */}
      <section className="py-24 -mt-16 relative z-20">
        <div className="container mx-auto px-4">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-center mb-20 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent"
          >
            Explore Categories
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {categories.slice(0, 6).map((category, index) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <CategoryCard category={category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <ProductGrid title="Featured Products" products={products} />

      {/* Best Sellers */}\
      
      <ProductGrid title="Best Sellers" products={products.slice(1)} className="bg-gradient-to-b from-white/50 to-blue-50/50" />

      {/* Testimonials */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800/50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-gray-900 to-primary bg-clip-text text-transparent">
              What Our Customers Say
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-12">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="space-y-6"
          >
            <Clock className="w-20 h-20 mx-auto text-primary mb-8 animate-pulse" />
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Get Premium Updates</h2>
            <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
              Be the first to hear about exclusive HP deals, new products, and limited-time offers
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                className="flex-1 px-6 py-5 bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl text-white placeholder-white/70 focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                placeholder="Enter your email"
                type="email"
              />
              <button className="btn-primary px-12 py-5 text-xl font-bold whitespace-nowrap shadow-2xl">
                Subscribe Now
              </button>
            </div>
            <p className="text-sm text-gray-400">We respect your privacy. Unsubscribe at any time.</p>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Home;
