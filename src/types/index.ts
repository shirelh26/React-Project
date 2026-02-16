export interface User {  // <--- לוודא שיש export בתחילת השורה
  id: string;
  email: string;
  name: string;
  isAdmin: boolean;
  password?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  salesCount: number;
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  content: string;
}