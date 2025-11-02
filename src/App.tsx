import { useState } from 'react';
import { GalleryPage } from './pages/GalleryPage';
import { AddDesignPage } from './pages/AddDesignPage';

type Page = 'gallery' | 'add';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('gallery');

  return (
    <>
      {currentPage === 'gallery' ? (
        <GalleryPage onNavigateToAdd={() => setCurrentPage('add')} />
      ) : (
        <AddDesignPage onNavigateToGallery={() => setCurrentPage('gallery')} />
      )}
    </>
  );
}

export default App;
