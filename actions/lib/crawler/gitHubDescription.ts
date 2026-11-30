export type GitHubDescriptionMode = "english" | "localized";

export interface GitHubLanguageDetection {
  language: string;
  isReliable(): boolean;
}

export function getReliableGitHubDescriptionLanguage(
  detection: GitHubLanguageDetection,
) {
  if (!detection.isReliable()) {
    return undefined;
  }

  const language = detection.language.trim().toLowerCase();
  return language || undefined;
}

export function getGitHubDescriptionForMode(
  description: string,
  language: string | undefined,
  mode: GitHubDescriptionMode,
) {
  if (mode === "localized") {
    return language && language !== "en" ? description : "";
  }

  return language === "en" ? description : "";
}

export function getGitHubDescriptionSourceLanguage(
  language: string | undefined,
) {
  return language || "";
}
