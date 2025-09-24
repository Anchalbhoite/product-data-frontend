// src/components/pages/CategoryPage.tsx
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ChevronRight, RefreshCw, ArrowLeft, Package } from 'lucide-react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '../ui/breadcrumb';
import { CategoryGridSkeleton } from '../LoadingSkeleton';
import { useQuery } from '@tanstack/react-query';

interface Navigation {
  id: number;
  slug: string;
  title: string;
}

interface Category {
  id: number;
  slug: string;
  title: string;
  productCount: number;
  lastScrapedAt?: string;
}

export function CategoryPage() {
  const { navigationSlug } = useParams<{ navigationSlug?: string }>();
  const API_URL = 'http://localhost:3000';

  // Fetch navigation headings
  const { data: headings = [], isLoading: isHeadingsLoading, error: headingsError } = useQuery<Navigation[]>({
    queryKey: ['navigation'],
    queryFn: async () => (await axios.get(`${API_URL}/navigation`)).data,
  });

  const navigationHeading = headings.find((h) => h.slug === navigationSlug);

  // Fetch categories
  const categoriesUrl = navigationHeading
    ? `${API_URL}/categories/navigation/${navigationHeading.id}`
    : `${API_URL}/categories`;

  const { data: categories = [], isLoading: isCategoriesLoading, error: categoriesError, refetch: refetchCategories } =
    useQuery<Category[]>({
      queryKey: ['categories', navigationHeading?.id],
      queryFn: async () => (await axios.get(categoriesUrl)).data,
      enabled: !isHeadingsLoading,
    });

  const handleRefreshCategories = () => refetchCategories();

  if (headingsError || categoriesError)
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Categories</h1>
        <p className="text-muted-foreground mb-4">Failed to load categories. Please try again.</p>
        <Button onClick={handleRefreshCategories}>
          <RefreshCw className="h-4 w-4 mr-2" />
          Retry
        </Button>
      </div>
    );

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
          {navigationHeading && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbPage>{navigationHeading.title}</BreadcrumbPage>
            </>
          )}
        </BreadcrumbList>
      </Breadcrumb>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            {navigationHeading?.title || 'All Categories'}
          </h1>
          <p className="text-muted-foreground">
            {navigationHeading ? 'Explore subcategories' : 'Browse all available categories'}
          </p>
        </div>
        <Button onClick={handleRefreshCategories} variant="outline">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Categories Grid */}
      {isCategoriesLoading ? (
        <CategoryGridSkeleton />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link key={category.id} to={`/categories/${category.slug}/products`}>
              <Card className="h-full transition-all duration-200 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                <CardContent className="p-6 flex flex-col justify-between h-full">
                  <div>
                    <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                      {category.title}
                    </h3>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-3">
                      <Package className="h-4 w-4" />
                      <span>{category.productCount || 0} products</span>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Last updated:{' '}
                      {category.lastScrapedAt
                        ? new Date(category.lastScrapedAt).toLocaleDateString()
                        : 'N/A'}
                    </p>
                  </div>
                  <div className="flex justify-end mt-4">
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
