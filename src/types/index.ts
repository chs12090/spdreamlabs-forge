export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
  price?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  price: string;
  category: string;
  isActive: boolean;
  demoLink?: string;
  buyLink?: string;
  createdAt: Date;
}