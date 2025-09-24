import { Link } from 'react-router-dom';
import { Star, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Product } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
  showCategory?: boolean;
}

export function ProductCard({ product, showCategory = false }: ProductCardProps) {
  return (
    <Card className="group h-full flex flex-col transition-all duration-200 hover:shadow-lg hover:scale-[1.02]">
      <CardContent className="p-4 flex-1">
        <div className="aspect-[3/4] relative mb-4 overflow-hidden rounded-md bg-muted">
          <ImageWithFallback
            src={product.imageUrl}
            alt={product.title}
            className="object-cover w-full h-full transition-transform duration-200 group-hover:scale-105"
          />
          {showCategory && (
            <Badge className="absolute top-2 left-2 text-xs">
              Category
            </Badge>
          )}
        </div>
        
        <div className="space-y-2">
          <h3 className="font-semibold leading-tight line-clamp-2">
            {product.title}
          </h3>
          
          {product.author && (
            <p className="text-sm text-muted-foreground">
              by {product.author}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-1">
              <span className="font-bold text-lg">
                £{product.price.toFixed(2)}
              </span>
            </div>
            
            <div className="flex items-center space-x-1 text-sm text-muted-foreground">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>4.2</span>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 flex flex-col space-y-2">
        <Link to={`/products/${product.slug}`} className="w-full">
          <Button className="w-full">
            View Details
          </Button>
        </Link>
        
        <div className="flex justify-between items-center w-full">
          <a
            href={product.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-muted-foreground hover:text-foreground flex items-center space-x-1"
          >
            <ExternalLink className="h-3 w-3" />
            <span>View on World of Books</span>
          </a>
        </div>
      </CardFooter>
    </Card>
  );
}