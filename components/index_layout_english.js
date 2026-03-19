import { ThemeProvider, theme, Box } from "@chakra-ui/react";
import React from "react";

export default function IndexLayoutEnglish({ children }) {
  return (
    <>
      <ThemeProvider theme={theme}>
        <Box>
          <main>{children}</main>
        </Box>
      </ThemeProvider>
    </>
  );
}
