import {
  RegisterRequest,
  RegisterResponse,
  VerifyCodeRequest,
  VerifyCodeResponse,
  AuthError,
  UpdateOrganizationRequest,
} from "../types/auth";

const API_BASE_URL = "/api/v1";

class AuthService {
  private async fetchApi<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    console.log(`[AuthService] Requesting: ${endpoint}`, { ...options, body: options.body ? JSON.parse(options.body as string) : null });

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        ...options.headers,
      },
    });

    console.log(`[AuthService] Response Status: ${response.status}`);

    const responseText = await response.text();
    console.log(`[AuthService] Response Body Preview:`, responseText.substring(0, 500));

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (err) {
      console.error("[AuthService] JSON Parse Error:", err);
      throw new Error(`Invalid JSON response: ${responseText.substring(0, 100)}...`);
    }

    if (!response.ok) {
      const error: AuthError = {
        message: data.message || "Произошла ошибка",
        errors: data.errors,
      };
      throw error;
    }

    return data;
  }

  async register(data: RegisterRequest): Promise<RegisterResponse> {
    return this.fetchApi<RegisterResponse>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async verifyCode(data: VerifyCodeRequest): Promise<VerifyCodeResponse> {
    return this.fetchApi<VerifyCodeResponse>("/auth/verify-phone", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateOrganization(data: UpdateOrganizationRequest): Promise<any> {
    const token = this.getToken();
    return this.fetchApi<any>("/organization", {
      method: "PATCH",
      body: JSON.stringify(data),
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });
  }

  async login(phone: string, password: string): Promise<VerifyCodeResponse> {
    return this.fetchApi<VerifyCodeResponse>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    });
  }

  async loginClient(phone: string, password: string): Promise<VerifyCodeResponse> {
    return this.fetchApi<VerifyCodeResponse>("/auth/login-client", {
      method: "POST",
      body: JSON.stringify({ phone, password }),
    });
  }

  saveToken(token: string): void {
    localStorage.setItem("auth_token", token);
  }

  getToken(): string | null {
    return localStorage.getItem("auth_token");
  }

  removeToken(): void {
    localStorage.removeItem("auth_token");
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}

export const authService = new AuthService();
