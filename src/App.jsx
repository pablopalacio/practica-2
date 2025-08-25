import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import CategoryButtons from './components/CategoryButtons';
import ImageGallery from './components/ImageGallery';
import { searchPhotos } from './services/flickrAPI';

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentQuery, setCurrentQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('');


  useEffect(() => {
    handleSearch('nature');
  }, []);

  const handleSearch = async (query) => {
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    setCurrentQuery(query);
    setActiveCategory('');

    try {
      const result = await searchPhotos(query);
      setImages(result.photos);
    } catch (err) {
      setError('Error al cargar las imágenes. Por favor, intenta de nuevo.');
      setImages([]);
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCategorySelect = async (category) => {
    setActiveCategory(category);
    setCurrentQuery('');
    await handleSearch(category);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-2">
            📸 SnapScout
          </h1>
          <p className="text-center text-gray-600 text-lg">
            Descubre imágenes increíbles con nuestra búsqueda inteligente
          </p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-8">
        <SearchBar onSearch={handleSearch} loading={loading} />
        <CategoryButtons 
          onCategorySelect={handleCategorySelect} 
          activeCategory={activeCategory}
          loading={loading}
        />
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 text-center">
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          </div>
        )}
        {!loading && !error && images.length > 0 && currentQuery && (
          <div className="text-center mb-6">
            <p className="text-gray-600">
              Mostrando resultados para: <span className="font-semibold text-blue-600">"{currentQuery}"</span>
            </p>
            <p className="text-sm text-gray-500">
              {images.length} imágenes encontradas
            </p>
          </div>
        )}
        <ImageGallery images={images} loading={loading} />


        {!loading && !error && images.length > 0 && (
          <div className="text-center mt-12">
            <button
              onClick={() => handleSearch(currentQuery || activeCategory)}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-8 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Cargar más imágenes
            </button>
          </div>
        )}
      </main>
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">
          </p>
          <p className="text-sm text-gray-500 mt-2">
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;