import { useTheme } from "@/lib/theme-provider";
import { getPersona, type ThemePersona } from "@/lib/theme-persona";

export function usePersona(): ThemePersona {
  const { theme } = useTheme();
  return getPersona(theme);
}
