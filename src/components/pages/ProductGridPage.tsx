// src/components/pages/ProductGridPage.tsx
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, RefreshCw, Filter, SortAsc, SortDesc, Grid, List } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '../ui/pagination';
import { ProductCard } from '../ProductCard';
import { ProductGridSkeleton } from '../LoadingSkeleton';
import { useTriggerScrape } from '../../hooks/useProducts';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

// --- Types ---
interface Category {
  id: string;
  slug: string;
  title: string;
  lastScrapedAt?: string;
}

interface Product {
   id: number;
  slug: string;
  sourceId?: string;
  title: string;
  author?: string;
  price: number;
  currency?: string;
  imageUrl?: string;
  sourceUrl?: string;
  lastScrapedAt?: string;
  categoryId: number; // number, not string
  description?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

interface PaginatedProducts {
  products: Product[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  
}

export function ProductGridPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>('title');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const pageLimit = 12;
  const API_URL = 'http://localhost:3000';

  const triggerScrape = useTriggerScrape();

  // --- Fetch Category ---
  const { data: category, isLoading: isCategoryLoading, error: categoryError } = useQuery<Category>({
    queryKey: ['category', categorySlug],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/categories/slug/${categorySlug}`);
      return res.data;
    },
    enabled: !!categorySlug,
  });

  // --- Fetch Products ---
  const { data: productsData, isLoading: isProductsLoading, error: productsError } = useQuery<PaginatedProducts>({
  queryKey: ['products', category?.id, currentPage, pageLimit],
  queryFn: async () => {
    if (!category?.id) return { products: [], total: 0, page: 1, limit: pageLimit, totalPages: 1 };
    const res = await axios.get(`${API_URL}/products?categoryId=${category.id}&page=${currentPage}&limit=${pageLimit}`);
    return res.data;
  },
  enabled: !!category?.id,
});


  // --- Handlers ---
  const handleRefreshProducts = () => {
    if (category?.id) {
      triggerScrape.mutate({ type: 'category', id: category.id });
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Error & Loading States ---
  if (categoryError || productsError) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Products</h1>
        <p className="text-muted-foreground mb-4">
          Failed to load products. Please try again.
        </p>
        <Button onClick={handleRefreshProducts} disabled={triggerScrape.isPending}>
          <RefreshCw className={`h-4 w-4 mr-2 ${triggerScrape.isPending ? 'animate-spin' : ''}`} />
          Retry
        </Button>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The requested category could not be found.
        </p>
        <Link to="/categories">
          <Button>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Categories
          </Button>
        </Link>
      </div>
    );
  }

  // --- Pagination ---
  const renderPagination = () => {
    if (!productsData || productsData.totalPages <= 1) return null;

    const pages: number[] = [];
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(productsData.totalPages, currentPage + 2);

    for (let i = startPage; i <= endPage; i++) pages.push(i);

    return (
      <Pagination className="mt-8">
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              size="default"
              onClick={() => handlePageChange(currentPage - 1)}
              className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
            />
          </PaginationItem>

          {pages.map((page) => (
            <PaginationItem key={page}>
              <PaginationLink
                size="default"
                onClick={() => handlePageChange(page)}
                isActive={page === currentPage}
                className="cursor-pointer"
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}

          <PaginationItem>
            <PaginationNext
              size="default"
              onClick={() => handlePageChange(currentPage + 1)}
              className={currentPage === productsData.totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  };

  // --- Render Page ---
  return (
    <div className="space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link to="/categories">Categories</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{category.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link to="/categories">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Categories
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold mb-2">{category.title}</h1>
            <div className="flex items-center space-x-2">
              <Badge variant="secondary">{productsData?.total || 0} products</Badge>
              <span className="text-sm text-muted-foreground">
                Last updated: {category.lastScrapedAt ? new Date(category.lastScrapedAt).toLocaleDateString() : 'N/A'}
              </span>
            </div>
          </div>
        </div>

        <Button
          onClick={handleRefreshProducts}
          disabled={triggerScrape.isPending}
          variant="outline"
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${triggerScrape.isPending ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-muted/50 rounded-lg">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium">Sort by:</span>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="title">Title</SelectItem>
                <SelectItem value="price">Price</SelectItem>
                <SelectItem value="author">Author</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
          >
            {sortOrder === 'asc' ? <SortAsc className="h-4 w-4" /> : <SortDesc className="h-4 w-4" />}
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">View:</span>
          <div className="flex border rounded-md">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {isProductsLoading ? (
        <ProductGridSkeleton count={pageLimit} />
      ) : productsData && productsData.products.length > 0 ? (
        <>
          <div
            className={`grid gap-6 ${
              viewMode === 'grid'
                ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
                : 'grid-cols-1 lg:grid-cols-2'
            }`}
          >
            {productsData.products.map((product) => (
              <ProductCard key={product.id} product={product} showCategory={false} />
            ))}
          </div>

          {renderPagination()}

          <div className="text-center text-sm text-muted-foreground">
            Showing {((currentPage - 1) * pageLimit) + 1} to{' '}
            {Math.min(currentPage * pageLimit, productsData.total)} of {productsData.total} products
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-lg font-semibold mb-2">No Products Found</h3>
          <p className="text-muted-foreground mb-4">
            No products are available in this category yet.
          </p>
          <Button onClick={handleRefreshProducts} disabled={triggerScrape.isPending}>
            <RefreshCw className={`h-4 w-4 mr-2 ${triggerScrape.isPending ? 'animate-spin' : ''}`} />
            Refresh Data
          </Button>
        </div>
      )}
    </div>
  );
}