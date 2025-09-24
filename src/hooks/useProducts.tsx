import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { 
  NavigationHeading, 
  Category, 
  Product, 
  ProductWithDetails, 
  PaginatedProducts 
} from '../types';
import { 
  mockNavigationHeadings, 
  mockCategories, 
  mockProducts 
} from '../data/mockData';

const API_URL = 'http://localhost:3000';

// Simulate API delays
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
const fetchNavigationHeadings = async (): Promise<NavigationHeading[]> => {
  await delay(500);
  return mockNavigationHeadings;
};

const fetchCategories = async (navigationId?: string): Promise<Category[]> => {
  await delay(300);
  if (navigationId) {
    return mockCategories.filter(cat => cat.navigationId === navigationId);
  }
  return mockCategories;
};

const fetchProducts = async (
  categoryId?: string, 
  page: number = 1, 
  limit: number = 12
): Promise<PaginatedProducts> => {
  await delay(600);
  
  let filteredProducts = mockProducts;
  if (categoryId) {
    filteredProducts = mockProducts.filter(product => String(product.categoryId) === categoryId);
  }
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const products = filteredProducts.slice(startIndex, endIndex);
  
  return {
    products,
    total: filteredProducts.length,
    page,
    limit,
    totalPages: Math.ceil(filteredProducts.length / limit)
  };
};

// Fetch products by category slug from backend
// const fetchProductsByCategorySlug = async (
//   slug: string, 
//   page: number = 1, 
//   limit: number = 12
// ): Promise<PaginatedProducts> => {
//   const res = await axios.get(`${API_URL}/categories/${slug}/products?page=${page}&limit=${limit}`);
//   return res.data;
// };
const fetchProductsByCategorySlug = async (slug: string, page = 1, limit = 12) => {
  const res = await axios.get(`${API_URL}/categories/${slug}/products?page=${page}&limit=${limit}`);
  return res.data; // this matches PaginatedProducts type
};

// Fetch product details
const fetchProductDetails = async (slug: string): Promise<ProductWithDetails> => {
  const res = await axios.get(`${API_URL}/products/${slug}`);
  if (res.status !== 200) throw new Error('Product Not Found');
  return res.data;
};

// ---- React Query Hooks ----

export const useProductDetails = (slug: string) => {
  return useQuery({
    queryKey: ['product-details', slug],
    queryFn: () => fetchProductDetails(slug),
    staleTime: 10 * 60 * 1000,
  });
};

export const useProductsByCategorySlug = (slug: string, page: number = 1, limit: number = 12) => {
  return useQuery({
    queryKey: ['products', slug, page, limit],
    queryFn: () => fetchProductsByCategorySlug(slug, page, limit),
    staleTime: 2 * 60 * 1000, // 2 minutes
  });
};

export function useNavigationHeadings() {
  return useQuery({
    queryKey: ['navigation-headings'],
    queryFn: async () => {
      const res = await axios.get(`${API_URL}/navigation`);
      return res.data;
    },
  });
}

export const useCategories = (navigationId?: string) => {
  return useQuery({
    queryKey: ['categories', navigationId],
    queryFn: () => fetchCategories(navigationId),
    staleTime: 5 * 60 * 1000,
  });
};

export const useProducts = (categoryId?: string, page: number = 1, limit: number = 12) => {
  return useQuery({
    queryKey: ['products', categoryId, page, limit],
    queryFn: () => fetchProducts(categoryId, page, limit),
    staleTime: 2 * 60 * 1000,
  });
};

const triggerScrape = async (target: { type: string; id: string }): Promise<void> => {
  await delay(1000);
  console.log(`Scraping ${target.type} with id ${target.id}`);
};

export const useTriggerScrape = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: triggerScrape,
    onSuccess: async (_, variables) => {
      if (variables.type === 'navigation') {
        queryClient.invalidateQueries({ queryKey: ['navigation-headings'] });
      } else if (variables.type === 'category') {
        queryClient.invalidateQueries({ queryKey: ['categories'] });
        queryClient.invalidateQueries({ queryKey: ['products'] });
      } else if (variables.type === 'product') {
        queryClient.invalidateQueries({ queryKey: ['product-details', variables.id] });
      }
      await axios.post(`${API_URL}/scrape`, { type: variables.type, id: variables.id });
    },
  });
};
