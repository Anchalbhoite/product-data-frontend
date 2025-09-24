import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout';
import { HomePage } from './components/pages/HomePage';
import { CategoryPage } from './components/pages/CategoryPage';
import { ProductGridPage } from './components/pages/ProductGridPage';
import { ProductDetailPage } from './components/pages/ProductDetailPage';

import { AboutPage } from './components/pages/AboutPage';
import { NotFoundPage } from './components/pages/NotFoundPage';
import { Toaster } from './components/ui/sonner';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 3,
      retryDelay: attemptIndex => Math.min(1000 * 2 ** attemptIndex, 30000),
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Layout>
          <Routes>
            {/* Home */}
            <Route path="/" element={<HomePage />} />

            {/* Categories */}
            <Route path="/categories" element={<CategoryPage />} />
            <Route path="/categories/:navigationSlug" element={<CategoryPage />} />

            {/* Products inside a category */}
            <Route path="/categories/:categorySlug/products" element={<ProductGridPage />} />

            {/* Product details */}
            <Route path="/products/:productSlug" element={<ProductDetailPage />} />

            {/* About */}
            <Route path="/about" element={<AboutPage />} />

            {/* Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          

          </Routes>
        </Layout>
        <Toaster />
      </Router>
    </QueryClientProvider>
  );
}

export default App;