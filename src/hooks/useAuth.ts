import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  useIsAuthenticated, 
  useCurrentUser, 
  useAuthLoading,
  useAuthError,
  useAuthStore
} from '../store/auth';
import authService from '../services/auth';
import { UserRole } from '../types/api';

/**
 * Hook principal de autenticación que combina todas las funcionalidades
 */
export const useAuth = () => {
  const isAuthenticated = useIsAuthenticated();
  const user = useCurrentUser();
  const isLoading = useAuthLoading();
  const error = useAuthError();
  
  // Obtener solo las acciones que necesitamos para evitar problemas de reactividad
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const clearError = useAuthStore((state) => state.clearError);

  return {
    // Estado
    isAuthenticated,
    user,
    isLoading,
    error,
    
    // Acciones principales
    login,
    logout,
    clearError,
    
    // Utilidades
    hasRole: (role: UserRole) => user?.role === role,
    hasAnyRole: (roles: UserRole[]) => user ? roles.includes(user.role) : false,
    isAdmin: () => user?.role === 'ADMIN',
    isAdminOrSupervisor: () => user ? ['ADMIN', 'SUPERVISOR'].includes(user.role) : false,
  };
};

/**
 * Hook para inicializar la autenticación al montar la app
 */
export const useAuthInitializer = () => {
  const initializeAuth = useAuthStore((state) => state.initializeAuth);
  const isLoading = useAuthLoading();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  return { isLoading };
};

/**
 * Hook para proteger rutas que requieren autenticación
 */
export const useRequireAuth = (redirectTo: string = '/login') => {
  const isAuthenticated = useIsAuthenticated();
  const isLoading = useAuthLoading();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Guardar la ubicación actual para redirigir después del login
      navigate(redirectTo, { 
        state: { from: location.pathname },
        replace: true 
      });
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo, location]);

  return { isAuthenticated, isLoading };
};

/**
 * Hook para proteger rutas que requieren roles específicos
 */
export const useRequireRole = (
  requiredRoles: UserRole | UserRole[], 
  redirectTo: string = '/dashboard'
) => {
  const isAuthenticated = useIsAuthenticated();
  const user = useCurrentUser();
  const isLoading = useAuthLoading();
  const navigate = useNavigate();

  const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];

  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      const hasRequiredRole = roles.includes(user.role);
      if (!hasRequiredRole) {
        navigate(redirectTo, { replace: true });
      }
    }
  }, [isAuthenticated, user, isLoading, navigate, redirectTo, roles]);

  const hasAccess = user ? roles.includes(user.role) : false;

  return { 
    hasAccess, 
    isLoading: isLoading || (isAuthenticated && !user) 
  };
};

/**
 * Hook para redirigir usuarios autenticados lejos de páginas públicas
 */
export const useRedirectIfAuthenticated = (redirectTo: string = '/dashboard') => {
  const isAuthenticated = useIsAuthenticated();
  const isLoading = useAuthLoading();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, isLoading, navigate, redirectTo]);

  return { isAuthenticated, isLoading };
};

/**
 * Hook para manejar el logout con confirmación
 */
export const useLogout = () => {
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = async (confirmation: boolean = true) => {
    if (confirmation) {
      const confirmed = window.confirm('¿Estás seguro de que quieres cerrar sesión?');
      if (!confirmed) return;
    }

    try {
      await logout();
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Error durante logout:', error);
      // Navegar al login de todas formas
      navigate('/login', { replace: true });
    }
  };

  return { logout: handleLogout };
};

/**
 * Hook para manejar el login con redirección
 */
export const useLogin = () => {
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (email: string, password: string) => {
    await login(email, password);
    
    // Redirigir a la página desde donde vino o al dashboard
    const from = (location.state as any)?.from || '/dashboard';
    navigate(from, { replace: true });
  };

  return { login: handleLogin };
};

/**
 * Hook para refrescar el perfil del usuario
 */
export const useRefreshProfile = () => {
  const refreshProfile = useAuthStore((state) => state.refreshProfile);
  
  const refresh = async () => {
    try {
      await refreshProfile();
    } catch (error) {
      console.error('Error al refrescar perfil:', error);
      throw error;
    }
  };

  return { refresh };
};

/**
 * Hook para validar permisos en componentes
 */
export const usePermissions = () => {
  const user = useCurrentUser();

  const can = (permission: string): boolean => {
    if (!user) return false;

    // Mapeo de permisos por rol
    const rolePermissions: Record<UserRole, string[]> = {
      [UserRole.ADMIN]: [
        'users.read', 'users.create', 'users.update', 'users.delete',
        'campaigns.read', 'campaigns.create', 'campaigns.update', 'campaigns.delete',
        'templates.read', 'templates.create', 'templates.update', 'templates.delete',
        'contacts.read', 'contacts.create', 'contacts.update', 'contacts.delete',
        'messages.read', 'messages.send',
        'settings.read', 'settings.update',
        'analytics.read'
      ],
      [UserRole.SUPERVISOR]: [
        'users.read', 'users.update',
        'campaigns.read', 'campaigns.create', 'campaigns.update',
        'templates.read', 'templates.create', 'templates.update',
        'contacts.read', 'contacts.create', 'contacts.update',
        'messages.read', 'messages.send',
        'analytics.read'
      ],
      [UserRole.MANAGER]: [
        'campaigns.read', 'campaigns.create', 'campaigns.update',
        'templates.read', 'templates.create',
        'contacts.read', 'contacts.create', 'contacts.update',
        'messages.read', 'messages.send',
        'analytics.read'
      ],
      [UserRole.AGENT]: [
        'contacts.read',
        'messages.read', 'messages.send',
        'templates.read'
      ]
    };

    return rolePermissions[user.role]?.includes(permission) || false;
  };

  const canAny = (permissions: string[]): boolean => {
    return permissions.some(permission => can(permission));
  };

  const canAll = (permissions: string[]): boolean => {
    return permissions.every(permission => can(permission));
  };

  return { can, canAny, canAll };
};

/**
 * Hook para obtener información del token actual
 */
export const useTokenInfo = () => {
  const tokenInfo = authService.getTokenInfo();
  const isTokenValid = authService.isAuthenticated();

  return {
    tokenInfo,
    isTokenValid,
    userId: tokenInfo?.userId,
    email: tokenInfo?.email,
    role: tokenInfo?.role,
  };
};

export default useAuth;