import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import portfolio4 from "@/assets/portfolio-4.jpg";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";

export type Category = "Reels" | "YouTube" | "Ads" | "Promo";

export interface Project {
  id: number;
  title: string;
  category: Category;
  thumbnail: string;
}

export const projects: Project[] = [
  { id: 1, title: "Neon Nights Reel", category: "Reels", thumbnail: portfolio1 },
  { id: 2, title: "Tech Review Setup", category: "YouTube", thumbnail: portfolio2 },
  { id: 3, title: "Luxury Brand Ad", category: "Ads", thumbnail: portfolio3 },
  { id: 4, title: "Motion Graphics Showreel", category: "Promo", thumbnail: portfolio4 },
  { id: 5, title: "Travel Vlog Series", category: "YouTube", thumbnail: portfolio5 },
  { id: 6, title: "Fitness Promo", category: "Ads", thumbnail: portfolio6 },
];

export const categories: Category[] = ["Reels", "YouTube", "Ads", "Promo"];
