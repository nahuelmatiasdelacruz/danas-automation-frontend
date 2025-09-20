import api from './api';
import type { 
  AuthResponse, 
  User
} from '../types/api';
import { UserRole } from '../types/api';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role?: UserRole;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
}

class AuthService {
  /**
   * Iniciar sesión
   */
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/login', credentials);
    
    // Guardar tokens en localStorage
    if (response.accessToken && response.refreshToken) {
      this.setTokens(response.accessToken, response.refreshToken);
    }
    
    return response;
  }

  /**
   * Registrar nuevo usuario
   */
  async register(userData: RegisterRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/auth/register', userData);
    
    // Guardar tokens en localStorage
    if (response.accessToken && response.refreshToken) {
      this.setTokens(response.accessToken, response.refreshToken);
    }
    
    return response;
  }

  /**
   * Cerrar sesión
   */
  async logout(): Promise<void> {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Continuar con logout local aunque falle el servidor
      console.warn('Error durante logout en servidor:', error);
    } finally {
      this.clearTokens();
    }
  }

  /**
   * Renovar token de acceso
   */
  async refreshToken(): Promise<{ accessToken: string; refreshToken: string; expiresIn: number }> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await api.post<{ accessToken: string; refreshToken: string; expiresIn: number }>(
      '/auth/refresh', 
      { refreshToken }
    );

    // Actualizar tokens
    this.setTokens(response.accessToken, response.refreshToken);
    
    return response;
  }

  /**
   * Obtener perfil del usuario actual
   */
  async getProfile(): Promise<User> {
    return api.get<User>('/auth/me');
  }

  /**
   * Actualizar perfil del usuario
   */
  async updateProfile(data: UpdateProfileRequest): Promise<User> {
    return api.patch<User>('/auth/profile', data);
  }

  /**
   * Cambiar contraseña
   */
  async changePassword(data: ChangePasswordRequest): Promise<{ message: string }> {
    return api.post<{ message: string }>('/auth/change-password', data);
  }

  /**
   * Solicitar reset de contraseña
   */
  async forgotPassword(data: ForgotPasswordRequest): Promise<{ message: string }> {
    return api.post<{ message: string }>('/auth/forgot-password', data);
  }

  /**
   * Resetear contraseña con token
   */
  async resetPassword(data: ResetPasswordRequest): Promise<{ message: string }> {
    return api.post<{ message: string }>('/auth/reset-password', data);
  }

  /**
   * Reenviar email de verificación
   */
  async resendVerification(): Promise<{ message: string }> {
    return api.post<{ message: string }>('/auth/resend-verification');
  }

  /**
   * Obtener todos los usuarios (solo admin)
   */
  async getAllUsers(): Promise<User[]> {
    return api.get<User[]>('/auth/users');
  }

  /**
   * Actualizar rol de usuario (solo admin)
   */
  async updateUserRole(userId: string, role: UserRole): Promise<User> {
    return api.patch<User>(`/auth/users/${userId}/role`, { role });
  }

  /**
   * Activar/desactivar usuario (solo admin/supervisor)
   */
  async updateUserStatus(userId: string, status: boolean): Promise<User> {
    return api.patch<User>(`/auth/users/${userId}/status`, { status });
  }

  // ============== TOKEN MANAGEMENT ==============

  /**
   * Guardar tokens en localStorage
   */
  setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem('accessToken', accessToken);
    localStorage.setItem('refreshToken', refreshToken);
  }

  /**
   * Obtener access token
   */
  getAccessToken(): string | null {
    return localStorage.getItem('accessToken');
  }

  /**
   * Obtener refresh token
   */
  getRefreshToken(): string | null {
    return localStorage.getItem('refreshToken');
  }

  /**
   * Limpiar tokens del localStorage
   */
  clearTokens(): void {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  }

  /**
   * Verificar si el usuario está autenticado
   */
  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) return false;

    try {
      // Verificar si el token no ha expirado
      const payload = JSON.parse(atob(token.split('.')[1]));
      const now = Date.now() / 1000;
      return payload.exp > now;
    } catch {
      return false;
    }
  }

  /**
   * Decodificar información básica del token (sin validar)
   */
  getTokenInfo(): { userId: string; email: string; role: UserRole } | null {
    const token = this.getAccessToken();
    if (!token) return null;

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        userId: payload.sub,
        email: payload.email,
        role: payload.role,
      };
    } catch {
      return null;
    }
  }

  /**
   * Verificar si el usuario tiene un rol específico
   */
  hasRole(role: UserRole): boolean {
    const tokenInfo = this.getTokenInfo();
    return tokenInfo?.role === role;
  }

  /**
   * Verificar si el usuario tiene alguno de los roles especificados
   */
  hasAnyRole(roles: UserRole[]): boolean {
    const tokenInfo = this.getTokenInfo();
    return tokenInfo ? roles.includes(tokenInfo.role) : false;
  }

  /**
   * Verificar si el usuario es admin
   */
  isAdmin(): boolean {
    return this.hasRole(UserRole.ADMIN);
  }

  /**
   * Verificar si el usuario es admin o supervisor
   */
  isAdminOrSupervisor(): boolean {
    return this.hasAnyRole([UserRole.ADMIN, UserRole.SUPERVISOR]);
  }
}

// Exportar instancia singleton
export const authService = new AuthService();
export default authService;