import { useEffect } from "react";
import TuiGrid from "tui-grid";

export default function useTuiGridThemeBlack() {
  useEffect(() => {
    const applyTheme = () => {
      TuiGrid.applyTheme("default", {
        grid: {
          border: "#ccc",
          text: "#333",
        },
        cell: {
          header: { background: "#fff" },
          rowHeader: { background: "#fff" },
          normal: {
            background: "#fff",
            text: "#333",
            showVerticalBorder: true,
            showHorizontalBorder: true,
          },
          disabled: { background: "#fff", text: "#7a7a7a" },
        },
      });
    };

    const handlePageShow = (event) => {
      if (event.persisted) {
        applyTheme();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    applyTheme();

    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);
}
