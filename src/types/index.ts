export type RestaurantStatus = "open" | "busy" | "closed";
export type PriceRange = "$" | "$$" | "$$$" | "$$$$";

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceRange: PriceRange;
  rating: number;
  reviewCount: number;
  distance: string;
  deliveryTime: string;
  status: RestaurantStatus;
  emoji: string;
  address: string;
  description: string;
  images: string[];
  chefId?: string;
}

export interface Chef {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  initials: string;
  bio: string;
  restaurantIds: string[];
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  restaurantId: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorInitials: string;
  content: string;
  restaurantTag?: string;
  likes: number;
  comments: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "agent" | "admin";
  favorites: string[];
}

export interface Review {
  id: string;
  restaurantId: string;
  authorName: string;
  rating: number;
  content: string;
  createdAt: string;
}
