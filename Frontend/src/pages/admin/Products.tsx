import React, { useEffect, useState } from 'react';
import { Product } from '../../types';
import { PlusIcon, SearchIcon, EditIcon, TrashIcon, UploadIcon } from 'lucide-react';

const AdminProducts: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // State for form fields
  const [currentProduct, setCurrentProduct] = useState<Partial<Product>>({
    name: '',
    price: 0,
    description: '',
    category: '',
    image: '', // This will hold the URL for preview
    stock: 0
  });
  
  // New state for the selected file
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  
  const [isEditing, setIsEditing] = useState(false);
  const [categories, setCategories] = useState<string[]>([]);

  const API_URL = 'http://localhost:8080/api/products';

  const fetchProducts = async () => {
    try {
      const response = await fetch(API_URL);
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
        setFilteredProducts(data);
        const uniqueCategories = [...new Set(data.map((product: Product) => product.category))] as string[];
        setCategories(uniqueCategories);
      }
    } catch (error) {
      console.error("Failed to fetch products", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    let result = [...products];
    if (searchTerm) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    if (categoryFilter) {
      result = result.filter(product => product.category === categoryFilter);
    }
    setFilteredProducts(result);
  }, [products, searchTerm, categoryFilter]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCategoryFilter(e.target.value);
  };

  const handleEditProduct = (product: Product) => {
    setCurrentProduct({ ...product });
    setSelectedFile(null); // Reset file when editing
    setIsEditing(true);
    setIsModalOpen(true);
  };

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await fetch(`${API_URL}/${productId}`, { method: 'DELETE' });
        setProducts(prev => prev.filter(p => p.id !== productId));
      } catch (error) {
        console.error("Error deleting product", error);
      }
    }
  };

  const handleAddNewProduct = () => {
    setCurrentProduct({
      name: '',
      price: 0,
      description: '',
      category: '',
      image: '',
      stock: 0
    });
    setSelectedFile(null);
    setIsEditing(false);
    setIsModalOpen(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCurrentProduct(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? parseFloat(value) : value
    }));
  };

  // Handle File Selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Use FormData to send file + text data
    const formData = new FormData();
    formData.append('name', currentProduct.name || '');
    formData.append('price', currentProduct.price?.toString() || '0');
    formData.append('description', currentProduct.description || '');
    formData.append('category', currentProduct.category || '');
    formData.append('stock', currentProduct.stock?.toString() || '0');
    
    if (selectedFile) {
      formData.append('image', selectedFile);
    }

    try {
      let response;
      if (isEditing && currentProduct.id) {
        response = await fetch(`${API_URL}/${currentProduct.id}`, {
          method: 'PUT',
          body: formData // fetch automatically sets Content-Type to multipart/form-data
        });
      } else {
        response = await fetch(API_URL, {
          method: 'POST',
          body: formData
        });
      }

      if (response.ok) {
        const savedProduct = await response.json();
        if (isEditing) {
          setProducts(prev => prev.map(p => p.id === savedProduct.id ? savedProduct : p));
        } else {
          setProducts(prev => [...prev, savedProduct]);
        }
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Error saving product", error);
    }
  };

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* ... Keep existing Header and Table code ... */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 md:mb-0">Products</h1>
        <button onClick={handleAddNewProduct} className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md font-medium transition-colors duration-300 flex items-center">
          <PlusIcon size={18} className="mr-2" />
          Add New Product
        </button>
      </div>
      
       {/* Products Table (Same as before) */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map(product => (
                <tr key={product.id}>
                  <td className="px-6 py-4 whitespace-nowrap flex items-center">
                    <img src={product.image || '/placeholder.png'} alt={product.name} className="h-10 w-10 rounded-md object-cover mr-3" />
                    <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-xs text-gray-500">{product.category}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.stock}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button onClick={() => handleEditProduct(product)} className="text-indigo-600 hover:text-indigo-900 mr-4"><EditIcon size={18} /></button>
                    <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:text-red-900"><TrashIcon size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-800">{isEditing ? 'Edit Product' : 'Add New Product'}</h2>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="px-6 py-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-medium mb-2">Product Name</label>
                    <input type="text" name="name" value={currentProduct.name} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Price ($)</label>
                    <input type="number" name="price" value={currentProduct.price} onChange={handleInputChange} required min="0" step="0.01" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Stock</label>
                    <input type="number" name="stock" value={currentProduct.stock} onChange={handleInputChange} required min="0" className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                  </div>
                  <div>
                    <label className="block text-gray-700 text-sm font-medium mb-2">Category</label>
                    <select name="category" value={currentProduct.category} onChange={handleInputChange} required className="w-full px-4 py-2 border border-gray-300 rounded-md">
                        <option value="">Select...</option>
                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                        <option value="electronics">Electronics</option>
                        <option value="clothing">Clothing</option>
                        <option value="new">+ New Category</option>
                    </select>
                  </div>
                  
                  {/* NEW: File Upload Input */}
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-medium mb-2">Product Image</label>
                    <div className="flex items-center space-x-4">
                        <input 
                            type="file" 
                            accept="image/*"
                            onChange={handleFileChange}
                            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                        />
                        {currentProduct.image && !selectedFile && (
                            <div className="h-12 w-12 relative">
                                <img src={currentProduct.image} alt="Preview" className="h-full w-full object-cover rounded" />
                            </div>
                        )}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-gray-700 text-sm font-medium mb-2">Description</label>
                    <textarea name="description" value={currentProduct.description} onChange={handleInputChange} required rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-md" />
                  </div>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-gray-200 flex justify-end space-x-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Save Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;