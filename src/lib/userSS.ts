import { AuthType } from "./constants";

export interface AuthTypeMetadata {
  authType: AuthType;
  autoRedirect: boolean;
  requiresVerification: boolean;
  anonymousUserEnabled: boolean | null;
  passwordMinLength: number;
}

/**
 * 🟢 MODO MARKETING
 * Auth e backend totalmente desativados
 */
export const getAuthTypeMetadataSS = async (): Promise<AuthTypeMetadata> => {
  return {
    authType: AuthType.DISABLED,
    autoRedirect: false,
    requiresVerification: false,
    anonymousUserEnabled: true,
    passwordMinLength: 8,
  };
};

export const getAuthDisabledSS = async (): Promise<boolean> => {
  return true;
};

export const getAuthUrlSS = async (): Promise<string> => {
  return "";
};

export const logoutSS = async (): Promise<null> => {
  return null;
};

export const getCurrentUserSS = async () => {
  return null;
};

// 🟢 Stub para compatibilidade em modo marketing
export const processCookies = () => {
  return "";
};
