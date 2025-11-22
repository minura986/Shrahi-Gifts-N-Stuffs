import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Product, FilterOptions } from '../types';
import ProductCard from '../components/products/ProductCard';
import ProductFilter from '../components/products/ProductFilter';

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [minMaxPrice, setMinMaxPrice] = useState({
    min: 0,
    max: 1000
  });
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<FilterOptions>({
    category: searchParams.get('category') || null,
    minPrice: null,
    maxPrice: null,
    sortBy: null
  });
  const [isLoading, setIsLoading] = useState(true);

  // Fetch products from Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('http://localhost:8080/api/products');
        if (response.ok) {
          const allProducts = await response.json();
          setProducts(allProducts);

          // Extract unique categories
          const uniqueCategories = [...new Set(allProducts.map((product: Product) => product.category))] as string[];
          setCategories(uniqueCategories);

          // Find min and max price
          if (allProducts.length > 0) {
            const prices = allProducts.map((product: Product) => product.price);
            setMinMaxPrice({
              min: Math.floor(Math.min(...prices)),
              max: Math.ceil(Math.max(...prices))
            });
          }
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    // Update filters if category is in URL
    const categoryParam = searchParams.get('category');
    if (categoryParam && categoryParam !== filters.category) {
      setFilters(prev => ({
        ...prev,
        category: categoryParam
      }));
    }
  }, [searchParams]);

  useEffect(() => {
    // Apply filters to products
    let result = [...products];
    
    // Filter by category
    if (filters.category) {
      result = result.filter(product => product.category === filters.category);
    }
    
    // Filter by price range
    if (filters.minPrice !== null) {
      result = result.filter(product => product.price >= filters.minPrice!);
    }
    if (filters.maxPrice !== null) {
      result = result.filter(product => product.price <= filters.maxPrice!);
    }
    
    // Apply sorting
    if (filters.sortBy) {
      switch (filters.sortBy) {
        case 'price-asc':
          result.sort((a, b) => a.price - b.price);
          break;
        case 'price-desc':
          result.sort((a, b) => b.price - a.price);
          break;
        case 'name-asc':
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case 'name-desc':
          result.sort((a, b) => b.name.localeCompare(a.name));
          break;
      }
    }
    setFilteredProducts(result);
    
    // Update URL if category filter changes
    if (filters.category) {
      setSearchParams({
        category: filters.category
      });
    } else {
      setSearchParams({});
    }
  }, [filters, products]);

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero section with Banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8 h-96 shadow-2xl group">
        {/* Background Image */}
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1950&q=80" 
          alt="Shop Banner" 
          className="absolute inset-0 w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
        />
        
        {/* Dark Overlay Gradient for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

        {/* Text Content */}
        <div className="relative z-10 h-full flex flex-col justify-center p-8 md:p-16 text-white max-w-3xl">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Welcome to <span className="text-indigo-400">Shrahi Gifts N Stuffs</span>
          </h1>
          <p className="text-xl mb-8 text-gray-200 leading-relaxed">
            Discover amazing products at unbeatable prices. Shop with confidence 
            and enjoy a seamless shopping experience today.
          </p>
          <div className="flex gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg hover:shadow-indigo-500/50">
              Shop Now
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/50 px-8 py-3 rounded-full font-semibold transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Filters - sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <ProductFilter filters={filters} onFilterChange={handleFilterChange} categories={categories} minMaxPrice={minMaxPrice} />
        </div>
        {/* Product grid */}
        <div className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {filters.category ? <span className="capitalize">{filters.category}</span> : 'All Products'}
            </h2>
            <p className="text-gray-600">{filteredProducts.length} products</p>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <div className="bg-gray-100 rounded-lg p-8 text-center">
              <h3 className="text-xl font-medium text-gray-700 mb-2">
                No products found
              </h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your filters or browse our other categories.
              </p>
              <button onClick={() => setFilters({
            category: null,
            minPrice: null,
            maxPrice: null,
            sortBy: null
          })} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md transition-colors duration-300">
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;