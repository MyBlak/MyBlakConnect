import { newsletters, type Newsletter, type InsertNewsletter, type Platform, type Story, type Location, type Testimonial } from "@shared/schema";

export interface IStorage {
  // Newsletter operations
  createNewsletterSubscription(newsletter: InsertNewsletter): Promise<Newsletter>;
  getNewsletterByEmail(email: string): Promise<Newsletter | undefined>;
  
  // Content operations
  getPlatforms(): Promise<Platform[]>;
  getStories(): Promise<Story[]>;
  getLocations(): Promise<Location[]>;
  getTestimonials(): Promise<Testimonial[]>;
}

export class MemStorage implements IStorage {
  private newsletters: Map<number, Newsletter>;
  private currentId: number;

  constructor() {
    this.newsletters = new Map();
    this.currentId = 1;
  }

  async createNewsletterSubscription(insertNewsletter: InsertNewsletter): Promise<Newsletter> {
    const id = this.currentId++;
    const newsletter: Newsletter = { 
      ...insertNewsletter, 
      id, 
      subscribedAt: new Date()
    };
    this.newsletters.set(id, newsletter);
    return newsletter;
  }

  async getNewsletterByEmail(email: string): Promise<Newsletter | undefined> {
    return Array.from(this.newsletters.values()).find(
      (newsletter) => newsletter.email === email,
    );
  }

  async getPlatforms(): Promise<Platform[]> {
    return [
      {
        id: "tv",
        name: "MyBlak TV",
        description: "Stream authentic African content, documentaries, and original programming celebrating our diverse cultures.",
        icon: "fas fa-tv",
        image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/tv"
      },
      {
        id: "marketplace",
        name: "Marketplace",
        description: "Discover authentic African products, support local artisans, and connect with businesses across the continent.",
        icon: "fas fa-shopping-bag",
        image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/marketplace"
      },
      {
        id: "language",
        name: "Language Hub",
        description: "Learn and preserve African languages through interactive courses and cultural immersion experiences.",
        icon: "fas fa-language",
        image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/languages"
      },
      {
        id: "research",
        name: "Research Center",
        description: "Access scholarly articles, historical archives, and cutting-edge research about Africa and its diaspora.",
        icon: "fas fa-microscope",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/research"
      },
      {
        id: "correspondents",
        name: "Correspondents",
        description: "Connect with local journalists and correspondents sharing authentic stories from across Africa.",
        icon: "fas fa-newspaper",
        image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/correspondents"
      },
      {
        id: "community",
        name: "Community",
        description: "Join discussions, network with professionals, and participate in cultural events and initiatives.",
        icon: "fas fa-users",
        image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
        link: "/community"
      }
    ];
  }

  async getStories(): Promise<Story[]> {
    return [
      {
        id: "tech-lagos",
        title: "Tech Revolution in Lagos",
        excerpt: "How young African entrepreneurs are building the next generation of fintech solutions, transforming financial access across the continent.",
        category: "Innovation",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/tech-lagos"
      },
      {
        id: "ancient-arts",
        title: "Preserving Ancient Arts",
        excerpt: "Meet the artisans keeping traditional African textile arts alive while innovating for modern markets worldwide.",
        category: "Culture",
        image: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/ancient-arts"
      },
      {
        id: "rhythms-unity",
        title: "Rhythms of Unity",
        excerpt: "Exploring how African music continues to influence global sounds while maintaining its authentic cultural roots.",
        category: "Music",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
        link: "/stories/rhythms-unity"
      }
    ];
  }

  async getLocations(): Promise<Location[]> {
    return [
      {
        id: "lagos",
        name: "Lagos, Nigeria",
        description: "Economic powerhouse with thriving tech scene",
        stories: 12,
        coordinates: [6.5244, 3.3792]
      },
      {
        id: "nairobi",
        name: "Nairobi, Kenya",
        description: "Innovation hub of East Africa",
        stories: 8,
        coordinates: [-1.2921, 36.8219]
      },
      {
        id: "cape-town",
        name: "Cape Town, South Africa",
        description: "Cultural diversity and natural beauty",
        stories: 15,
        coordinates: [-33.9249, 18.4241]
      }
    ];
  }

  async getTestimonials(): Promise<Testimonial[]> {
    return [
      {
        id: "amara",
        name: "Amara Okafor",
        role: "Tech Entrepreneur",
        quote: "MyBlak has been instrumental in connecting me with other African innovators. The platform's marketplace helped me reach customers across the continent.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        id: "kofi",
        name: "Kofi Asante",
        role: "Cultural Historian",
        quote: "The Research Center is a treasure trove of African history. I've contributed several papers and connected with scholars worldwide.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      },
      {
        id: "fatima",
        name: "Fatima Diallo",
        role: "Language Teacher",
        quote: "Through the Language Hub, I'm helping preserve Wolof while learning Amharic. The cultural exchange is incredible.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b898?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150",
        rating: 5
      }
    ];
  }
}

export const storage = new MemStorage();
