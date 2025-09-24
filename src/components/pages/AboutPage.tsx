import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Database, Globe, Zap, Shield, Code, Github, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

export function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <BookOpen className="h-8 w-8 text-primary" />
          <h1 className="text-4xl font-bold">Product Data Explorer</h1>
        </div>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A production-ready platform for exploring product data from World of Books, 
          built with modern web technologies and real-time scraping capabilities.
        </p>
        <div className="flex justify-center space-x-4">
          <Link to="/">
            <Button>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">
            <Button variant="outline">
              <Github className="h-4 w-4 mr-2" />
              View Source
            </Button>
          </a>
        </div>
      </div>

      {/* Technology Stack */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Technology Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-5 w-5 text-blue-500" />
                <span>Frontend</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">React</Badge>
                <Badge variant="secondary">Next.js 14</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Tailwind CSS</Badge>
                <Badge variant="secondary">React Router</Badge>
                <Badge variant="secondary">TanStack Query</Badge>
                <Badge variant="secondary">shadcn/ui</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Modern React application with App Router, responsive design, 
                and optimistic UI updates for smooth user experience.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-5 w-5 text-green-500" />
                <span>Backend</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">NestJS</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">PostgreSQL</Badge>
                <Badge variant="secondary">Crawlee</Badge>
                <Badge variant="secondary">Playwright</Badge>
                <Badge variant="secondary">Redis</Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                Robust backend with RESTful APIs, job queuing, rate limiting, 
                and intelligent caching for optimal performance.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Key Features */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-yellow-500" />
                <span>Real-time Scraping</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                On-demand data collection from World of Books using Crawlee and Playwright. 
                Handles navigation headings, categories, products, and detailed product information.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-500" />
                <span>Smart Caching</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Intelligent caching system with configurable TTL prevents excessive scraping 
                while ensuring data freshness. Includes deduplication and conditional refresh.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-green-500" />
                <span>Responsive Design</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Fully responsive interface with WCAG AA accessibility standards, 
                skeleton loading states, and smooth transitions across all devices.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Architecture Overview */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Architecture Overview</h2>
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold mb-2">Three-Tier Architecture</h3>
                <div className="flex justify-center items-center space-x-8 text-sm">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                      <Code className="h-8 w-8 text-blue-600" />
                    </div>
                    <p className="font-medium">Frontend</p>
                    <p className="text-muted-foreground">React SPA</p>
                  </div>
                  <div className="text-muted-foreground">→</div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                      <Globe className="h-8 w-8 text-green-600" />
                    </div>
                    <p className="font-medium">API Server</p>
                    <p className="text-muted-foreground">NestJS</p>
                  </div>
                  <div className="text-muted-foreground">→</div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                      <Database className="h-8 w-8 text-purple-600" />
                    </div>
                    <p className="font-medium">Database</p>
                    <p className="text-muted-foreground">PostgreSQL</p>
                  </div>
                </div>
              </div>
              
              <Separator />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Core Components</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• RESTful API endpoints with OpenAPI docs</li>
                    <li>• Background job processing with queues</li>
                    <li>• Rate limiting and exponential backoff</li>
                    <li>• Comprehensive error handling and logging</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Data Pipeline</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>• Ethical web scraping with robots.txt respect</li>
                    <li>• Data deduplication and normalization</li>
                    <li>• Relationship mapping and unique constraints</li>
                    <li>• Incremental updates and cache invalidation</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Database Schema */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Database Schema</h2>
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-3">Core Entities</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">navigation</p>
                    <p className="text-muted-foreground text-xs">id, title, slug, last_scraped_at</p>
                  </div>
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">category</p>
                    <p className="text-muted-foreground text-xs">id, navigation_id, parent_id, title, slug, product_count</p>
                  </div>
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">product</p>
                    <p className="text-muted-foreground text-xs">id, source_id, title, price, currency, image_url, source_url</p>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Supporting Tables</h4>
                <div className="space-y-3">
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">product_detail</p>
                    <p className="text-muted-foreground text-xs">product_id, description, specs, ratings_avg, reviews_count</p>
                  </div>
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">review</p>
                    <p className="text-muted-foreground text-xs">id, product_id, author, rating, text, created_at</p>
                  </div>
                  <div className="p-3 bg-muted rounded-md">
                    <p className="font-medium">scrape_job</p>
                    <p className="text-muted-foreground text-xs">id, target_url, target_type, status, started_at, finished_at</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Contact Information */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Contact & Links</h2>
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Project Information</h4>
                <div className="space-y-2 text-sm">
                  <p className="text-muted-foreground">
                    This is a demonstration project showcasing modern web development 
                    practices for a full-stack product exploration platform.
                  </p>
                  <div className="flex items-center space-x-2">
                    <ExternalLink className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Data source:</span>
                    <a 
                      href="https://www.worldofbooks.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      World of Books
                    </a>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Technical Details</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Built with React 18 and Next.js 14</p>
                  <p>• TypeScript for type safety</p>
                  <p>• Tailwind CSS for styling</p>
                  <p>• shadcn/ui component library</p>
                  <p>• TanStack Query for data fetching</p>
                  <p>• Responsive and accessible design</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <div className="text-center text-sm text-muted-foreground py-8 border-t">
        <p>© 2024 Product Data Explorer. Built for demonstration purposes.</p>
        <p>All product data is sourced from World of Books through ethical scraping practices.</p>
      </div>
    </div>
  );
}