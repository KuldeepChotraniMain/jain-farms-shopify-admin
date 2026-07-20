// Design tokens for the admin panel. Named colors describe intent so the
// palette can be swapped without hunting for raw hex values everywhere.
export const palette = {
  bg: "#F5F6F8",
  surface: "#FFFFFF",
  ink: "#101828",
  inkMuted: "#667085",
  border: "#EDEFF3",
  mint: "#14C79A",
  mintSoft: "#E4FAF3",
  rose: "#F04452",
  roseSoft: "#FDE9EA",
  amber: "#F5A623",
  amberSoft: "#FDF3E1",
  violet: "#7C6FF0",
  violetSoft: "#EFEDFD",
  navy: "#0B1220",
};

export function getAntdTheme(mode = "light") {
  const isDark = mode === "dark";

  return {
    token: {
      colorPrimary: palette.mint,
      colorLink: palette.mint,
      colorInfo: palette.mint,
      colorSuccess: palette.mint,
      colorError: palette.rose,
      colorWarning: palette.amber,
      borderRadius: 12,
      fontFamily:
        "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      colorBgLayout: isDark ? "#0B0F19" : palette.bg,
      colorBgContainer: isDark ? "#151A26" : palette.surface,
      colorBorderSecondary: isDark ? "#232838" : palette.border,
      colorText: isDark ? "#E7E9EE" : palette.ink,
      colorTextSecondary: isDark ? "#98A2B3" : palette.inkMuted,
    },
    components: {
      Layout: {
        siderBg: isDark ? "#0B0F19" : palette.surface,
        headerBg: "transparent",
        bodyBg: isDark ? "#0B0F19" : palette.bg,
      },
      Menu: {
        itemBg: "transparent",
        itemSelectedBg: isDark ? "#1F2430" : "#0B1220",
        itemSelectedColor: "#FFFFFF",
        itemHoverBg: isDark ? "#1A1F2B" : "#F2F3F5",
        itemColor: isDark ? "#98A2B3" : "#667085",
        itemHeight: 44,
        iconSize: 18,
      },
      Card: {
        borderRadiusLG: 16,
      },
      Table: {
        headerBg: "transparent",
        borderColor: isDark ? "#232838" : palette.border,
      },
      Tag: {
        borderRadiusSM: 999,
      },
      Button: {
        controlHeight: 40,
      },
      Input: {
        controlHeight: 40,
      },
    },
  };
}
