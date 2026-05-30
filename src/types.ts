export interface Product {
  id: string;
  name: string;
  category: string;
  reference: string;
  image: string;
  description: string;
  isNew?: boolean;
}

export interface StoreLocation {
  id: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
}

export interface Department {
  id: string;
  name: string;
  description: string;
  icon: string;
}
