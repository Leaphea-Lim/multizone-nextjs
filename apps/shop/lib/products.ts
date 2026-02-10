export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  description: string;
}

export const getAllProducts: Product[] = [
  {
    id: '1',
    name: 'iPhone 17 Pro Max',
    image: '/iPhone-17-Pro-Max.jpg', 
    price: 1099,
    description: 'Titanium. So strong. So light. So Pro.'
  },
  {
    id: '2',
    name: 'MacBook Pro',
    image: '/macbook-pro.jpg',  
    price: 999,
    description: 'The ultimate iPhone experience.'
  },
  {
    id: '3',
    name: 'Ipad Pro',
    image: '/ipad-pro.webp',  
    price: 799,
    description: 'A total powerhouse.'
  },
  {
    id: '4',
    name: 'Apple Watch Pro',
    image: '/apple-watch.jpg',  
    price: 799,
    description: 'A total powerhouse.'
  },
  {
    id: '5',
    name: 'AirPods Pro',
    image: '/airpods-pro.png',  
    price: 799,
    description: 'A total powerhouse.'
  },
  {
    id: '6',
    name: 'Apple VR Pro',
    image: '/apple-vr-pro.webp',  
    price: 799,
    description: 'A total powerhouse.'
  }
];
