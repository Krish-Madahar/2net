export interface AppUser {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  profiles: UserProfileData[];
  currentProfileId?: string;
  watchlist: string[];
  recentlyWatched: string[];
  createdAt: number;
}

export interface UserProfileData {
  id: string;
  name: string;
  avatarUrl: string;
  color: string;
  isKids: boolean;
}

export interface AdminUser extends AppUser {
  role: 'admin' | 'superadmin';
  permissions: string[];
}