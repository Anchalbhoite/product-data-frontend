import { NavigationHeading, Category, Product, ProductDetail, Review } from '../types';

export const mockNavigationHeadings: NavigationHeading[] = [
  {
    id: '1',
    title: 'Books',
    slug: 'books',
    lastScrapedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    title: 'Children\'s Books',
    slug: 'childrens-books',
    lastScrapedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '3',
    title: 'Academic & Education',
    slug: 'academic-education',
    lastScrapedAt: '2024-01-15T10:30:00Z'
  },
  {
    id: '4',
    title: 'Fiction',
    slug: 'fiction',
    lastScrapedAt: '2024-01-15T10:30:00Z'
  }
];

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    navigationId: '1',
    title: 'Mystery & Thriller',
    slug: 'mystery-thriller',
    productCount: 1250,
    lastScrapedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: 'cat-2',
    navigationId: '1',
    title: 'Science Fiction',
    slug: 'science-fiction',
    productCount: 890,
    lastScrapedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: 'cat-3',
    navigationId: '1',
    title: 'Romance',
    slug: 'romance',
    productCount: 2100,
    lastScrapedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: 'cat-4',
    navigationId: '2',
    title: 'Picture Books',
    slug: 'picture-books',
    productCount: 560,
    lastScrapedAt: '2024-01-15T11:00:00Z'
  },
  {
    id: 'cat-5',
    navigationId: '2',
    title: 'Young Adult',
    slug: 'young-adult',
    productCount: 780,
    lastScrapedAt: '2024-01-15T11:00:00Z'
  }
];

export const mockProducts: Product[] = [
  {
    id: 'prod-1',
    sourceId: 'wob-12345',
    title: 'The Silent Patient',
    author: 'Alex Michaelides',
    price: 8.99,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/alex-michaelides/silent-patient/9781409181637',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-1'
  },
  {
    id: 'prod-2',
    sourceId: 'wob-12346',
    title: 'Dune',
    author: 'Frank Herbert',
    price: 12.99,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/frank-herbert/dune/9780593099322',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-2'
  },
  {
    id: 'prod-3',
    sourceId: 'wob-12347',
    title: 'It Ends with Us',
    author: 'Colleen Hoover',
    price: 7.99,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/colleen-hoover/it-ends-with-us/9781501110368',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-3'
  },
  {
    id: 'prod-4',
    sourceId: 'wob-12348',
    title: 'The Very Hungry Caterpillar',
    author: 'Eric Carle',
    price: 5.99,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/eric-carle/very-hungry-caterpillar/9780140569322',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-4'
  },
  {
    id: 'prod-5',
    sourceId: 'wob-12349',
    title: 'The Seven Husbands of Evelyn Hugo',
    author: 'Taylor Jenkins Reid',
    price: 9.99,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/taylor-jenkins-reid/seven-husbands-evelyn-hugo/9781501161933',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-5'
  },
  {
    id: 'prod-6',
    sourceId: 'wob-12350',
    title: 'Gone Girl',
    author: 'Gillian Flynn',
    price: 8.49,
    currency: 'GBP',
    imageUrl: '/api/placeholder/300/400',
    sourceUrl: 'https://worldofbooks.com/en-gb/books/gillian-flynn/gone-girl/9780307588371',
    lastScrapedAt: '2024-01-15T12:00:00Z',
    categoryId: 'cat-1'
  }
];

export const mockProductDetails: ProductDetail[] = [
  {
    productId: 'prod-1',
    description: 'Alicia Berenson\'s life is seemingly perfect. A famous painter married to an in-demand fashion photographer, she lives in a grand house overlooking a park in one of London\'s most desirable areas. One evening her husband Gabriel returns home late from a fashion shoot, and Alicia shoots him five times in the face, and then never speaks another word.',
    specs: {
      pages: 336,
      format: 'Paperback',
      language: 'English',
      dimensions: '19.8 x 12.9 x 2.1 cm'
    },
    ratingsAvg: 4.2,
    reviewsCount: 1524,
    publisher: 'Orion Publishing Co',
    publicationDate: '2019-02-07',
    isbn: '9781409181637'
  },
  {
    productId: 'prod-2',
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange, a drug capable of extending life and enhancing consciousness.',
    specs: {
      pages: 688,
      format: 'Paperback',
      language: 'English',
      dimensions: '19.8 x 12.9 x 4.3 cm'
    },
    ratingsAvg: 4.5,
    reviewsCount: 2341,
    publisher: 'Ace Books',
    publicationDate: '2019-08-01',
    isbn: '9780593099322'
  }
];

export const mockReviews: Review[] = [
  {
    id: 'rev-1',
    productId: 'prod-1',
    author: 'BookLover123',
    rating: 5,
    text: 'Absolutely gripping psychological thriller! Could not put it down. The twists and turns kept me guessing until the very end.',
    createdAt: '2024-01-10T14:30:00Z'
  },
  {
    id: 'rev-2',
    productId: 'prod-1',
    author: 'ReadingAddict',
    rating: 4,
    text: 'Great story with complex characters. The psychology behind the silence was fascinating.',
    createdAt: '2024-01-08T09:15:00Z'
  },
  {
    id: 'rev-3',
    productId: 'prod-2',
    author: 'SciFiFan',
    rating: 5,
    text: 'A masterpiece of science fiction. Herbert\'s world-building is unparalleled.',
    createdAt: '2024-01-12T16:45:00Z'
  }
];