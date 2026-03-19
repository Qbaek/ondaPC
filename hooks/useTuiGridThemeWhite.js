import { useEffect } from "react";
import TuiGrid from "tui-grid";

export default function useTuiGridThemeWhite() {
  useEffect(() => {
    const applyTheme = () => {
      TuiGrid.applyTheme("default", {
        grid: {
          border: "#ccc",
          text: "#333",
        },
        cell: {
          header: {
            background: "#5499C7",
            text: "#fff",
          },
          rowHeader: {
            background: "#fff",
          },
          normal: {
            background: "#f6f6f6",
            showVerticalBorder: true,
            showHorizontalBorder: true,
          },
          disabled: {
            background: "#fff",
            text: "#7a7a7a",
          },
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
