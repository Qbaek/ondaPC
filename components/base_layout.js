import { ThemeProvider, theme, Box } from "@chakra-ui/react";
import Footer from "./footer";
import Header from "./header";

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
