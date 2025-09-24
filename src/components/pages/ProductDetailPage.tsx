import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Star, ExternalLink, RefreshCw, Package, Calendar, User, BookOpen } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '../ui/breadcrumb';
import { ProductCard } from '../ProductCard';
import { ReviewCard } from '../ReviewCard';
import { ProductDetailSkeleton } from '../LoadingSkeleton';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface Review {
  id: string;
  productId: string;
  author: string;
  rating: number;
  text: string;
  createdAt: string;
}

interface Product {
  id: number;
  slug: string;
  title: string;
  author?: string;
  price: number;
  categoryId: number;
  category?: {
    id: number;
    title: string;
    slug: string;
  };
  imageUrl?: string;
  sourceUrl?: string;
  sourceId?: string;
  lastScrapedAt?: string;
  description?: string | null;
  detail?: {
    description?: string;
    specs?: Record<string, any>;
    ratingsAvg: number;
    reviewsCount: number;
    publisher?: string;
    publicationDate?: string;
    isbn?: string;
  };
  reviews?: Review[];
  recommendations?: Product[];
}

export function ProductDetailPage() {
  const { productSlug } = useParams<{ productSlug: string }>();
  const API_URL = 'http://localhost:3000';

  const { data: product, isLoading, error, refetch } = useQuery<Product>({
    queryKey: ['product', productSlug],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/products/slug/${productSlug}`);
      return res.data;
    },
    enabled: !!productSlug,
  });

  const renderStars = (rating: number) =>
    Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-muted-foreground'}`}
      />
    ));

  if (isLoading) return <ProductDetailSkeleton />;

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-4">
          The requested product could not be found or failed to load.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/categories">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Browse Categories
            </Button>
          </Link>
          <Button onClick={() => refetch()} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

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
            <BreadcrumbPage>{product.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      {/* Back Button */}
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={() => window.history.back()}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>
        <Button onClick={() => refetch()} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh
        </Button>
      </div>

      {/* Product Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image */}
        <div className="space-y-4">
          <div className="aspect-[3/4] w-full max-w-md mx-auto bg-muted rounded-lg overflow-hidden">
            <ImageWithFallback src={product.imageUrl} alt={product.title} className="object-cover w-full h-full" />
          </div>
          <div className="text-center">
            {product.sourceUrl && (
              <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-1 text-sm text-muted-foreground hover:text-foreground">
                <ExternalLink className="h-3 w-3" />
                <span>View on World of Books</span>
              </a>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-6">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          {product.author && <p className="text-lg text-muted-foreground">by {product.author}</p>}
          <div className="flex items-center space-x-4 mb-4">
            <span className="text-2xl font-bold text-primary">₹{Number(product.price).toFixed(2)}</span>
            {product.detail && (
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1">
                  {renderStars(Math.round(product.detail?.ratingsAvg ?? 0))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {(product.detail?.ratingsAvg ?? 0).toFixed(1)} ({product.detail?.reviewsCount ?? 0} reviews)
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          {product.detail?.description && (
            <div>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-muted-foreground leading-relaxed">{product.detail.description}</p>
            </div>
          )}

          {/* Specs */}
          {product.detail && (
            <div>
              <h3 className="font-semibold mb-3">Product Details</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                {product.detail.publisher && <div className="flex items-center space-x-2"><BookOpen className="h-4 w-4 text-muted-foreground" /><span>Publisher:</span><span>{product.detail.publisher}</span></div>}
                {product.detail.publicationDate && <div className="flex items-center space-x-2"><Calendar className="h-4 w-4 text-muted-foreground" /><span>Published:</span><span>{new Date(product.detail.publicationDate).toLocaleDateString()}</span></div>}
                {product.detail.isbn && <div className="flex items-center space-x-2"><Package className="h-4 w-4 text-muted-foreground" /><span>ISBN:</span><span className="font-mono text-xs">{product.detail.isbn}</span></div>}
                {product.detail.specs?.pages && <div className="flex items-center space-x-2"><span>Pages:</span><span>{product.detail.specs.pages}</span></div>}
                {product.detail.specs?.format && <div className="flex items-center space-x-2"><span>Format:</span><span>{product.detail.specs.format}</span></div>}
                {product.detail.specs?.language && <div className="flex items-center space-x-2"><span>Language:</span><span>{product.detail.specs.language}</span></div>}
              </div>
            </div>
          )}

          {/* Action */}
          {product.sourceUrl && (
            <a href={product.sourceUrl} target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="w-full sm:w-auto">
                <ExternalLink className="h-4 w-4 mr-2" /> View on World of Books
              </Button>
            </a>
          )}
        </div>
      </div>

      {/* Reviews & Recommendations */}
      <Tabs defaultValue="reviews" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reviews">Reviews ({product.reviews?.length || 0})</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations ({product.recommendations?.length || 0})</TabsTrigger>
        </TabsList>

        <TabsContent value="reviews" className="space-y-4">
          {product.reviews && product.reviews.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {product.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <User className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Reviews Yet</h3>
                <p className="text-muted-foreground">Be the first to review this product on World of Books.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="recommendations" className="space-y-4">
          {product.recommendations && product.recommendations.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {product.recommendations.map((rec) => (
                <ProductCard key={rec.id} product={rec} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">No Recommendations</h3>
                <p className="text-muted-foreground">Recommendations will appear here based on similar products.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>

      {/* Metadata */}
      <div className="text-xs text-muted-foreground text-center pt-8 border-t">
        <p>Product data last updated: {new Date(product.lastScrapedAt || '').toLocaleString()}</p>
        <p>Source ID: {product.sourceId}</p>
      </div>
    </div>
  );
}
