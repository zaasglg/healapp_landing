export type AccountType = "pansionat" | "agency" | "specialist" | "relative" | "client";

export type CaregiverType = "pension" | "agency" | "private";

export interface RegisterRequest {
  phone: string;
  password: string;
  password_confirmation: string;
  account_type: AccountType;
  first_name?: string;
  last_name?: string;
  organization_name?: string;
  referral_code?: string;
}

export interface RegisterResponse {
  message: string;
  phone: string;
}

export interface UpdateProfileRequest {
  organization_name?: string;
  address?: string;
}

export interface UpdateProfileResponse {
  message: string;
  user: any;
}

export interface UpdateOrganizationRequest {
  name: string;
  phone: string;
  address: string;
  description?: string;
}

export interface AuthError {
  message: string;
  errors?: Record<string, string[]>;
}

export interface VerifyCodeRequest {
  phone: string;
  code: string;
}

export interface VerifyCodeResponse {
  access_token: string;
  user: {
    id: string;
    phone: string;
    account_type: AccountType;
    first_name?: string;
    last_name?: string;
  };
}

// Маппинг типов организаций на account_type для API
export const mapCaregiverTypeToAccountType = (
  type: CaregiverType
): AccountType => {
  switch (type) {
    case "pension":
      return "pansionat";
    case "agency":
      return "agency";
    case "private":
      return "specialist";
  }
};
