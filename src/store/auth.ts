import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import authService from '../services/auth';
import type { User, AuthResponse } from '../types/api';

export interface AuthState {
  // Estado
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  // Acciones
  login: (email: string, password: string) => Promise<void>;
  register: (userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (data: {
    firstName?: string;
    lastName?: string;
    email?: string;
  }) => Promise<void>;
  changePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  clearError: () => void;
  initializeAuth: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  devtools(
    persist(
      (set, get) => ({
        // Estado inicial
        user: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,

        // ============== ACCIONES ==============

        /**
         * Iniciar sesión
         */
        login: async (email: string, password: string) => {
          set({ isLoading: true, error: null });
          
          try {
            const response: AuthResponse = await authService.login({ email, password });
            
            set({
              user: response.user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } catch (error: any) {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: error.message || 'Error al iniciar sesión',
            });
            throw error;
          }
        },

        /**
         * Registrar usuario
         */
        register: async (userData) => {
          set({ isLoading: true, error: null });
          
          try {
            const response: AuthResponse = await authService.register(userData);
            
            set({
              user: response.user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } catch (error: any) {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: error.message || 'Error al registrar usuario',
            });
            throw error;
          }
        },

        /**
         * Cerrar sesión
         */
        logout: async () => {
          set({ isLoading: true });
          
          try {
            await authService.logout();
          } catch (error) {
            console.warn('Error durante logout:', error);
          } finally {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        },

        /**
         * Actualizar perfil del usuario desde el servidor
         */
        refreshProfile: async () => {
          if (!get().isAuthenticated) return;

          set({ isLoading: true });
          
          try {
            const user = await authService.getProfile();
            set({
              user,
              isLoading: false,
              error: null,
            });
          } catch (error: any) {
            set({
              isLoading: false,
              error: error.message || 'Error al obtener perfil',
            });
            
            // Si es error 401, hacer logout
            if (error.statusCode === 401) {
              get().logout();
            }
          }
        },

        /**
         * Actualizar perfil del usuario
         */
        updateProfile: async (data) => {
          set({ isLoading: true, error: null });
          
          try {
            const updatedUser = await authService.updateProfile(data);
            set({
              user: updatedUser,
              isLoading: false,
              error: null,
            });
          } catch (error: any) {
            set({
              isLoading: false,
              error: error.message || 'Error al actualizar perfil',
            });
            throw error;
          }
        },

        /**
         * Cambiar contraseña
         */
        changePassword: async (currentPassword: string, newPassword: string) => {
          set({ isLoading: true, error: null });
          
          try {
            await authService.changePassword({
              currentPassword,
              newPassword,
            });
            
            set({
              isLoading: false,
              error: null,
            });
          } catch (error: any) {
            set({
              isLoading: false,
              error: error.message || 'Error al cambiar contraseña',
            });
            throw error;
          }
        },

        /**
         * Limpiar error
         */
        clearError: () => {
          set({ error: null });
        },

        /**
         * Inicializar autenticación al cargar la app
         */
        initializeAuth: async () => {
          // Verificar si hay tokens válidos
          if (!authService.isAuthenticated()) {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });
            return;
          }

          set({ isLoading: true });
          
          try {
            // Obtener perfil del usuario para validar el token
            const user = await authService.getProfile();
            set({
              user,
              isAuthenticated: true,
              isLoading: false,
              error: null,
            });
          } catch (error) {
            // Si falla, limpiar tokens y estado
            authService.clearTokens();
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
              error: null,
            });
          }
        },
      }),
      {
        name: 'auth-storage',
        // Solo persistir datos básicos del usuario, no tokens (están en localStorage)
        partialize: (state) => ({
          user: state.user,
          isAuthenticated: state.isAuthenticated,
        }),
        // Omitir funciones para evitar problemas de serialización
        skipHydration: false,
      }
    ),
    {
      name: 'auth-store',
    }
  )
);

// ============== SELECTORES ==============

/**
 * Hook para verificar si el usuario está autenticado
 */
export const useIsAuthenticated = () => 
  useAuthStore(state => state.isAuthenticated);

/**
 * Hook para obtener el usuario actual
 */
export const useCurrentUser = () => 
  useAuthStore(state => state.user);

/**
 * Hook para verificar si el usuario tiene un rol específico
 */
export const useHasRole = (role: string) => 
  useAuthStore(state => state.user?.role === role);

/**
 * Hook para verificar si el usuario tiene alguno de los roles especificados
 */
export const useHasAnyRole = (roles: string[]) => 
  useAuthStore(state => state.user ? roles.includes(state.user.role) : false);

/**
 * Hook para verificar si el usuario es admin
 */
export const useIsAdmin = () => 
  useAuthStore(state => state.user?.role === 'ADMIN');

/**
 * Hook para verificar si el usuario es admin o supervisor
 */
export const useIsAdminOrSupervisor = () => 
  useAuthStore(state => 
    state.user ? ['ADMIN', 'SUPERVISOR'].includes(state.user.role) : false
  );

/**
 * Hook para obtener estado de loading
 */
export const useAuthLoading = () => 
  useAuthStore(state => state.isLoading);

/**
 * Hook para obtener error de autenticación
 */
export const useAuthError = () => 
  useAuthStore(state => state.error);

export default useAuthStore;