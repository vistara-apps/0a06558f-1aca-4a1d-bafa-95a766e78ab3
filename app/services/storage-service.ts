import { GeneratedAd, User } from '../types';

// In a real app, this would use a database like PostgreSQL with Prisma
// For this demo, we'll use localStorage with fallbacks

export class StorageService {
  private static readonly USERS_KEY = 'adspark_users';
  private static readonly ADS_KEY = 'adspark_ads';
  private static readonly CURRENT_USER_KEY = 'adspark_current_user';

  // User management
  static getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    try {
      const userData = localStorage.getItem(this.CURRENT_USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch {
      return null;
    }
  }

  static setCurrentUser(user: User): void {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(user));
      this.saveUser(user);
    } catch (error) {
      console.error('Error saving current user:', error);
    }
  }

  static createUser(address: string): User {
    const user: User = {
      userId: address,
      connectedSocialAccounts: [],
      subscriptionTier: 'free',
      generationCredits: 3 // Free tier gets 3 credits
    };

    this.setCurrentUser(user);
    return user;
  }

  private static saveUser(user: User): void {
    if (typeof window === 'undefined') return;
    
    try {
      const users = this.getAllUsers();
      const existingIndex = users.findIndex(u => u.userId === user.userId);
      
      if (existingIndex >= 0) {
        users[existingIndex] = user;
      } else {
        users.push(user);
      }
      
      localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving user:', error);
    }
  }

  private static getAllUsers(): User[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const users = localStorage.getItem(this.USERS_KEY);
      return users ? JSON.parse(users) : [];
    } catch {
      return [];
    }
  }

  // Ad management
  static saveGeneratedAd(ad: GeneratedAd): void {
    if (typeof window === 'undefined') return;
    
    try {
      const ads = this.getAllAds();
      ads.push(ad);
      localStorage.setItem(this.ADS_KEY, JSON.stringify(ads));
    } catch (error) {
      console.error('Error saving ad:', error);
    }
  }

  static getUserAds(userId: string): GeneratedAd[] {
    try {
      const ads = this.getAllAds();
      return ads.filter(ad => ad.userId === userId);
    } catch {
      return [];
    }
  }

  private static getAllAds(): GeneratedAd[] {
    if (typeof window === 'undefined') return [];
    
    try {
      const ads = localStorage.getItem(this.ADS_KEY);
      return ads ? JSON.parse(ads) : [];
    } catch {
      return [];
    }
  }

  // Credit management
  static useCredit(userId: string): boolean {
    const user = this.getCurrentUser();
    if (!user || user.userId !== userId) return false;
    
    if (user.generationCredits <= 0) return false;
    
    user.generationCredits -= 1;
    this.setCurrentUser(user);
    return true;
  }

  static addCredits(userId: string, amount: number): void {
    const user = this.getCurrentUser();
    if (!user || user.userId !== userId) return;
    
    user.generationCredits += amount;
    this.setCurrentUser(user);
  }
}
