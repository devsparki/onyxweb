import {
  CombinedSettings,
  EnterpriseSettings,
  ApplicationStatus,
  Settings,
  QueryHistoryType,
} from "@/app/admin/settings/interfaces";
import { HOST_URL } from "@/lib/constants";
import { getWebVersion } from "@/lib/version";

/**
 * 🟢 MODO MARKETING
 * Backend totalmente desativado
 */

export async function fetchSettingsSS(): Promise<CombinedSettings> {
  const settings: Settings = {
    auto_scroll: true,
    application_status: ApplicationStatus.ACTIVE,
    gpu_enabled: false,
    maximum_chat_retention_days: null,
    notifications: [],
    needs_reindexing: false,
    anonymous_user_enabled: true,
    deep_research_enabled: true,
    temperature_override_enabled: true,
    query_history_type: QueryHistoryType.NORMAL,
  };

  const enterpriseSettings: EnterpriseSettings | null = null;

  return {
    settings,
    enterpriseSettings,
    customAnalyticsScript: null,
    webVersion: getWebVersion(),
    webDomain: HOST_URL,
  };
}

// 🟢 Stub para evitar erro de import no layout
export async function fetchEnterpriseSettingsSS() {
  return null;
}
