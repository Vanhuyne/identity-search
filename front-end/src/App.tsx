import { useState, useEffect } from 'react';
import './App.css';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import SearchBox from './components/SearchBox';
import SearchResults from './components/SearchResults';
import { useWalletIdentity } from './hooks/useWalletIdentity';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { identity, isLoading, error, refetch } = useWalletIdentity(searchTerm || null);

  const handleSearch = async (term: string): Promise<void> => {
    console.log('Search term:', term);
    setSearchTerm(term);
  };
  
  const handleCloseResults = (): void => {
    setSearchTerm('');
  };

  // // Debug log when identity changes
  // useEffect(() => {
  //   console.log('Identity data updated:', identity);
  // }, [identity]);

  // // Debug log for errors
  // useEffect(() => {
  //   if (error) {
  //     console.error('Error in component:', error);
  //   }
  // }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-blue-50 flex flex-col">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 flex-grow flex flex-col">
        <div className="grid gap-6 md:gap-8">
          <Header />
          <HeroSection />
          <div className="flex flex-col items-center">
            <SearchBox onSearch={handleSearch} isLoading={isLoading} />
            {/* SearchResults now renders directly below SearchBox */}
            <SearchResults 
              searchTerm={searchTerm}
              onClose={handleCloseResults}
              results={identity}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
        
        <div className="mt-auto pt-6">
          {/* Optional footer content could go here */}
        </div>
      </div>
    </div>
  );
}

export default App;

