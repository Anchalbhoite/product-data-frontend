import { Link } from 'react-router-dom';
import { ChevronRight, BookOpen, TrendingUp, RefreshCw } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Skeleton } from '../ui/skeleton';
import { useNavigationHeadings, useTriggerScrape } from '../../hooks/useProducts';


export function HomePage() {
  const { data: headings, isLoading, error } = useNavigationHeadings();
  const triggerScrape = useTriggerScrape();

  const handleRefreshData = () => {
    triggerScrape.mutate({ type: 'navigation', id: 'all' });
  };

  if (error) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold text-red-600 mb-4">Error Loading Data</h1>
        <p className="text-muted-foreground mb-4">
          Failed to load navigation headings. Please try again.
        </p>
        <Button onClick={handleRefreshData} disabled={triggerScrape.isPending}>
          <RefreshCw className={`h-4 w-4 mr-2 ${triggerScrape.isPending ? 'animate-spin' : ''}`} />
          Retry
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
        <div className="max-w-3xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Product Data Explorer
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Discover and explore thousands of books from World of Books with our comprehensive product explorer. 
            Navigate through categories, browse products, and access detailed information powered by real-time scraping.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/categories">
              <Button size="lg" className="w-full sm:w-auto">
                <BookOpen className="h-5 w-5 mr-2" />
                Browse Categories
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="lg" 
              onClick={handleRefreshData}
              disabled={triggerScrape.isPending}
              className="w-full sm:w-auto"
            >
              <RefreshCw className={`h-5 w-5 mr-2 ${triggerScrape.isPending ? 'animate-spin' : ''}`} />
              Refresh Data
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation Headings */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Browse by Category</h2>
            <p className="text-muted-foreground">
              Explore our main category headings sourced directly from World of Books
            </p>
          </div>
          <Badge variant="secondary" className="flex items-center space-x-1">
            <TrendingUp className="h-3 w-3" />
            <span>Live Data</span>
          </Badge>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <Card key={i} className="h-32">
                <CardContent className="p-6 h-full flex flex-col justify-center">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {headings?.map((heading: any) => (
              <Link key={heading.id} to={`/categories/${heading.slug}`}>
                <Card className="h-32 transition-all duration-200 hover:shadow-lg hover:scale-[1.02] cursor-pointer group">
                  <CardContent className="p-6 h-full flex flex-col justify-between">
                    <div>
                      <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                        {heading.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Last updated: {new Date(heading.lastScrapedAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex justify-end">
                      <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Features Section */}
      <section className="py-12">
        <h2 className="text-3xl font-bold text-center mb-12">Platform Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-5 w-5 text-primary" />
                <span>Real-time Scraping</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Data is scraped on-demand from World of Books using Crawlee and Playwright, 
                ensuring you always have the latest product information.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>Smart Caching</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Intelligent caching system prevents excessive scraping while keeping data fresh, 
                with configurable TTL and conditional refresh strategies.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <RefreshCw className="h-5 w-5 text-primary" />
                <span>Browse History</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Your browsing history is persisted both client-side and server-side, 
                allowing you to resume your exploration seamlessly.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 rounded-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2">Platform Statistics</h2>
          <p className="text-muted-foreground">
            Live data from our scraping operations
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 text-center">
          <div>
            <p className="text-3xl font-bold text-primary">4</p>
            <p className="text-sm text-muted-foreground">Navigation Headings</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary">5</p>
            <p className="text-sm text-muted-foreground">Categories</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary">6</p>
            <p className="text-sm text-muted-foreground">Products Indexed</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-primary">3</p>
            <p className="text-sm text-muted-foreground">Recent Reviews</p>
          </div>
        </div>
      </section>
    </div>
  );
}