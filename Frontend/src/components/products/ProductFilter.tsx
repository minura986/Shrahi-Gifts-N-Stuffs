import React, { useEffect, useState } from 'react';
import { FilterIcon, XIcon } from 'lucide-react';
import { FilterOptions } from '../../types';
interface ProductFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  categories: string[];
  minMaxPrice: {
    min: number;
    max: number;
  };
}
const ProductFilter: React.FC<ProductFilterProps> = ({
  filters,
  onFilterChange,
  categories,
  minMaxPrice
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [localFilters, setLocalFilters] = useState<FilterOptions>(filters);
  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);
  const handleApplyFilters = () => {
    onFilterChange(localFilters);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };
  const handleResetFilters = () => {
    const resetFilters: FilterOptions = {
      category: null,
      minPrice: null,
      maxPrice: null,
      sortBy: null
    };
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };
  return <div className="relative">
      {/* Mobile Filter Button */}
      <button className="md:hidden flex items-center bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-200 text-gray-700 mb-4" onClick={() => setIsOpen(!isOpen)}>
        <FilterIcon size={18} className="mr-2" />
        Filters
      </button>
      {/* Filter Panel */}
      <div className={`
        bg-white rounded-lg shadow-md border border-gray-200
        md:block
        ${isOpen ? 'block fixed inset-0 z-50 overflow-auto p-4 bg-white' : 'hidden'}
      `}>
        {/* Mobile Header */}
        {isOpen && <div className="flex justify-between items-center mb-4 md:hidden">
            <h2 className="text-xl font-bold">Filters</h2>
            <button onClick={() => setIsOpen(false)} className="p-2">
              <XIcon size={24} />
            </button>
          </div>}
        <div className="p-4">
          <h3 className="text-lg font-medium mb-3">Categories</h3>
          <div className="space-y-2 mb-6">
            <div className="flex items-center">
              <input type="radio" id="category-all" name="category" checked={localFilters.category === null} onChange={() => setLocalFilters(prev => ({
              ...prev,
              category: null
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="category-all" className="ml-2 text-gray-700">
                All Categories
              </label>
            </div>
            {categories.map(category => <div key={category} className="flex items-center">
                <input type="radio" id={`category-${category}`} name="category" checked={localFilters.category === category} onChange={() => setLocalFilters(prev => ({
              ...prev,
              category
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
                <label htmlFor={`category-${category}`} className="ml-2 text-gray-700 capitalize">
                  {category}
                </label>
              </div>)}
          </div>
          <h3 className="text-lg font-medium mb-3">Price Range</h3>
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-2">
              <span className="text-gray-600">$</span>
              <input type="number" placeholder={minMaxPrice.min.toString()} value={localFilters.minPrice ?? ''} onChange={e => setLocalFilters(prev => ({
              ...prev,
              minPrice: e.target.value ? Number(e.target.value) : null
            }))} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500" />
              <span className="text-gray-600">to</span>
              <span className="text-gray-600">$</span>
              <input type="number" placeholder={minMaxPrice.max.toString()} value={localFilters.maxPrice ?? ''} onChange={e => setLocalFilters(prev => ({
              ...prev,
              maxPrice: e.target.value ? Number(e.target.value) : null
            }))} className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-1 focus:ring-indigo-500" />
            </div>
          </div>
          <h3 className="text-lg font-medium mb-3">Sort By</h3>
          <div className="space-y-2 mb-6">
            <div className="flex items-center">
              <input type="radio" id="sort-default" name="sortBy" checked={localFilters.sortBy === null} onChange={() => setLocalFilters(prev => ({
              ...prev,
              sortBy: null
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="sort-default" className="ml-2 text-gray-700">
                Default
              </label>
            </div>
            <div className="flex items-center">
              <input type="radio" id="sort-price-asc" name="sortBy" checked={localFilters.sortBy === 'price-asc'} onChange={() => setLocalFilters(prev => ({
              ...prev,
              sortBy: 'price-asc'
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="sort-price-asc" className="ml-2 text-gray-700">
                Price: Low to High
              </label>
            </div>
            <div className="flex items-center">
              <input type="radio" id="sort-price-desc" name="sortBy" checked={localFilters.sortBy === 'price-desc'} onChange={() => setLocalFilters(prev => ({
              ...prev,
              sortBy: 'price-desc'
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="sort-price-desc" className="ml-2 text-gray-700">
                Price: High to Low
              </label>
            </div>
            <div className="flex items-center">
              <input type="radio" id="sort-name-asc" name="sortBy" checked={localFilters.sortBy === 'name-asc'} onChange={() => setLocalFilters(prev => ({
              ...prev,
              sortBy: 'name-asc'
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="sort-name-asc" className="ml-2 text-gray-700">
                Name: A to Z
              </label>
            </div>
            <div className="flex items-center">
              <input type="radio" id="sort-name-desc" name="sortBy" checked={localFilters.sortBy === 'name-desc'} onChange={() => setLocalFilters(prev => ({
              ...prev,
              sortBy: 'name-desc'
            }))} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500" />
              <label htmlFor="sort-name-desc" className="ml-2 text-gray-700">
                Name: Z to A
              </label>
            </div>
          </div>
          <div className="flex flex-col space-y-2">
            <button onClick={handleApplyFilters} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-md transition-colors duration-300">
              Apply Filters
            </button>
            <button onClick={handleResetFilters} className="border border-gray-300 hover:border-gray-400 text-gray-700 font-medium py-2 px-4 rounded-md transition-colors duration-300">
              Reset Filters
            </button>
          </div>
        </div>
      </div>
    </div>;
};
export default ProductFilter;