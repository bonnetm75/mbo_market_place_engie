import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '../types/user';
import { apiService, CurrentUserResponse } from '../services/api';

// Demo/fallback user for when API is unavailable
const fallbackUser: User = {
  id: '1',
  name: 'Demo User',
  email: 'demo@engie.com',
  role: UserRole.CONSUMER,
  organization: 'ENGIE Data Intelligence',
  avatar: undefined
};

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  isProvider: boolean;
  isConsumer: boolean;
  isAdmin: boolean;
  isLoading: boolean;
  error: string | null;
  logout: () => void;
  refetch: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

// Known user avatars (Databricks doesn't provide avatars)
const knownUserAvatars: Record<string, string> = {
  'elghali.benchekroun@databricks.com': 'https://ca.slack-edge.com/E02727P8HV4-U05TRC8UE4T-6ae00704f9a7-512',
  'xn6717@engie.com': 'https://ca.slack-edge.com/E02727P8HV4-U05TRC8UE4T-6ae00704f9a7-512',
  'jose.gutierrez@databricks.com': 'https://ca.slack-edge.com/E02727P8HV4-U03SWTRAGDR-495a6ed6459a-512',
  'hn6560@engie.com': 'https://ca.slack-edge.com/E02727P8HV4-U03SWTRAGDR-495a6ed6459a-512',
  'stephane.goudeau@databricks.com': 'https://ca.slack-edge.com/E02727P8HV4-U09CHS1HWA1-09acb1017eef-512',
  'zn6692@engie.com': 'https://ca.slack-edge.com/E02727P8HV4-U09CHS1HWA1-09acb1017eef-512',
  'marc.bonnet@databricks.com': 'https://ca.slack-edge.com/E02727P8HV4-U08TRUQ4RNX-a8fd8ebcf496-512',
  'wl6709@engie.com': 'https://ca.slack-edge.com/E02727P8HV4-U08TRUQ4RNX-a8fd8ebcf496-512',
  'idriss.ouazzani@databricks.com': 'https://ca.slack-edge.com/E02727P8HV4-U05JDM4KYP4-79a495e49a6c-512',
  'aak253@engie.com': 'https://cdn.theorg.com/9eab45f2-3434-4244-a349-67fd9f5a5bfc_thumb.jpg',
  'dca354@engie.com': 'https://storage.googleapis.com/endurance-apps-liip/media/cache/engie_expert_jumbotron_grid_fs/66fabaa4e416211d6508bfdc',
  'qh2043@engie.com': 'https://www.alliancy.fr/wp-content/uploads/2020/06/Matthieu-Pestel-Engie.jpg'
};

// Admin users by email (hardcoded for now)
const adminEmails = [
  'xn6717@engie.com',
  'elghali.benchekroun@databricks.com'
];

/**
 * Get avatar URL for a user by email
 */
function getUserAvatar(email: string): string | undefined {
  const normalizedEmail = email.toLowerCase().trim();
  return knownUserAvatars[normalizedEmail];
}

/**
 * Convert API user response to internal User type
 */
function mapApiUserToUser(apiUser: CurrentUserResponse): User {
  // Determine role based on groups/roles from Databricks
  let role = UserRole.CONSUMER;
  
  const email = (apiUser.email || apiUser.userName).toLowerCase().trim();
  
  // Check for admin indicators - email-based or group-based
  const isAdminByEmail = adminEmails.some(adminEmail => 
    adminEmail.toLowerCase() === email
  );
  
  const isAdminByGroup = apiUser.groups.some(g => 
    g.toLowerCase().includes('admin') || 
    g.toLowerCase().includes('admins')
  ) || apiUser.roles.some(r => 
    r.toLowerCase().includes('admin')
  );
  
  const isAdmin = isAdminByEmail || isAdminByGroup;
  
  // Check for provider indicators
  const isProvider = apiUser.groups.some(g => 
    g.toLowerCase().includes('provider') || 
    g.toLowerCase().includes('publisher') ||
    g.toLowerCase().includes('data-owners')
  );
  
  if (isAdmin) {
    role = UserRole.ADMIN;
  } else if (isProvider) {
    role = UserRole.PROVIDER;
  }
  
  return {
    id: apiUser.id,
    name: apiUser.displayName || `${apiUser.givenName} ${apiUser.familyName}`.trim() || apiUser.userName,
    email,
    role,
    organization: 'ENGIE',
    avatar: getUserAvatar(email)
  };
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const apiUser = await apiService.getCurrentUser();
      const mappedUser = mapApiUserToUser(apiUser);
      setUser(mappedUser);
    } catch (err) {
      console.warn('Failed to fetch user from API, using fallback:', err);
      setError(err instanceof Error ? err.message : 'Failed to fetch user');
      // Use fallback user when API is unavailable (e.g., development mode)
      setUser(fallbackUser);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch user on mount
  useEffect(() => {
    fetchUser();
  }, []);

  const isProvider = user?.role === UserRole.PROVIDER || user?.role === UserRole.ADMIN;
  const isConsumer = user?.role === UserRole.CONSUMER || user?.role === UserRole.PROVIDER || user?.role === UserRole.ADMIN;
  const isAdmin = user?.role === UserRole.ADMIN;

  const logout = () => {
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        isProvider,
        isConsumer,
        isAdmin,
        isLoading,
        error,
        logout,
        refetch: fetchUser
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
