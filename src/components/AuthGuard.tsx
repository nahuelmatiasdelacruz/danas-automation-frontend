import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useRequireAuth, useRequireRole } from '../hooks/useAuth';
import { useCurrentUser } from '../store/auth';
import { UserRole } from '../types/api';

// Componente de loading
const AuthLoading: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="text-center space-y-4">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p className="text-muted-foreground">Verificando autenticación...</p>
    </div>
  </div>
);

// Props para AuthGuard
interface AuthGuardProps {
  children: React.ReactNode;
  requireAuth?: boolean;
  requireRoles?: UserRole | UserRole[];
  fallback?: React.ReactNode;
  redirectTo?: string;
}

/**
 * Componente para proteger rutas que requieren autenticación y/o roles específicos
 */
export const AuthGuard: React.FC<AuthGuardProps> = ({
  children,
  requireAuth = true,
  requireRoles,
  fallback = <AuthLoading />,
  redirectTo = '/login'
}) => {
  const location = useLocation();

  // Si se requiere autenticación
  if (requireAuth) {
    const { isAuthenticated, isLoading } = useRequireAuth(redirectTo);

    if (isLoading) {
      return <>{fallback}</>;
    }

    if (!isAuthenticated) {
      return <Navigate 
        to={redirectTo} 
        state={{ from: location.pathname }} 
        replace 
      />;
    }
  }

  // Si se requieren roles específicos
  if (requireRoles) {
    const { hasAccess, isLoading } = useRequireRole(requireRoles, '/dashboard');

    if (isLoading) {
      return <>{fallback}</>;
    }

    if (!hasAccess) {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return <>{children}</>;
};

/**
 * Componente HOC para proteger páginas completas
 */
export const withAuthGuard = <P extends object>(
  Component: React.ComponentType<P>,
  options: Omit<AuthGuardProps, 'children'> = {}
) => {
  return (props: P) => (
    <AuthGuard {...options}>
      <Component {...props} />
    </AuthGuard>
  );
};

/**
 * Componente para proteger rutas solo para usuarios autenticados
 */
export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ 
  children 
}) => (
  <AuthGuard requireAuth>
    {children}
  </AuthGuard>
);

/**
 * Componente para proteger rutas solo para administradores
 */
export const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ 
  children 
}) => (
  <AuthGuard requireAuth requireRoles={UserRole.ADMIN}>
    {children}
  </AuthGuard>
);

/**
 * Componente para proteger rutas para admin y supervisor
 */
export const AdminOrSupervisorRoute: React.FC<{ children: React.ReactNode }> = ({ 
  children 
}) => (
  <AuthGuard requireAuth requireRoles={[UserRole.ADMIN, UserRole.SUPERVISOR]}>
    {children}
  </AuthGuard>
);

/**
 * Componente para rutas públicas (redirige a dashboard si está autenticado)
 */
export const PublicRoute: React.FC<{ children: React.ReactNode }> = ({ 
  children 
}) => {
  const { isAuthenticated, isLoading } = useRequireAuth();
  const location = useLocation();

  if (isLoading) {
    return <AuthLoading />;
  }

  if (isAuthenticated) {
    const from = (location.state as any)?.from || '/dashboard';
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
};

/**
 * Componente para renderizar contenido condicionalmente basado en roles
 */
interface ConditionalRenderProps {
  children: React.ReactNode;
  roles?: UserRole | UserRole[];
  requireAuth?: boolean;
  fallback?: React.ReactNode;
}

export const ConditionalRender: React.FC<ConditionalRenderProps> = ({
  children,
  roles,
  requireAuth = false,
  fallback = null
}) => {
  const { isAuthenticated } = useRequireAuth('/login');
  const user = useCurrentUser();

  // Si se requiere autenticación y no está autenticado
  if (requireAuth && !isAuthenticated) {
    return <>{fallback}</>;
  }

  // Si se especifican roles
  if (roles && user) {
    const requiredRoles = Array.isArray(roles) ? roles : [roles];
    const hasRole = requiredRoles.includes(user.role);
    
    if (!hasRole) {
      return <>{fallback}</>;
    }
  }

  return <>{children}</>;
};

/**
 * Hook personalizado para usar en componentes que necesitan verificar autenticación
 */
export const useAuthGuard = (requireRoles?: UserRole | UserRole[]) => {
  const { isAuthenticated, isLoading } = useRequireAuth();
  const user = useCurrentUser();

  const hasAccess = React.useMemo(() => {
    if (!isAuthenticated || !user) return false;
    
    if (!requireRoles) return true;
    
    const roles = Array.isArray(requireRoles) ? requireRoles : [requireRoles];
    return roles.includes(user.role);
  }, [isAuthenticated, user, requireRoles]);

  return {
    isAuthenticated,
    user,
    hasAccess,
    isLoading
  };
};

export default AuthGuard;