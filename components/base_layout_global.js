import { ThemeProvider, theme, Box } from "@chakra-ui/react";
import Footer from "./footer_english";
import Header from "./header_english";

export default function BaseLayout({ children }) {
  return (
    <>
      <ThemeProvider theme={theme}>
        <Box minHeight="100vh" display="flex" flexDirection="column">
          <Header />
          <Box
            flex="1"
            paddingTop="100px"
            display="flex"
            flexDirection="column"
          >
            <main className="min-height" style={{ flex: 1 }}>
              {children}
            </main>
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </>
  );
}
