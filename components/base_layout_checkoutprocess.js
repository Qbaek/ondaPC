import { ThemeProvider, theme, Box, Flex } from "@chakra-ui/react";
import Footer from "./footer";
import Header from "./header";
import HeaderEnglish from "./header_english";
import FooterEnglish from "./footer_english";
import { useRouter } from "next/router";

export default function BaseLayout({ children }) {
  const router = useRouter();
  const { lang } = router.query;

  const isEnglish = lang === "en";

  return (
    <ThemeProvider theme={theme}>
      <Flex
        direction="column"
        minHeight="100vh" // 화면 높이 전체 확보
      >
        {/* Header */}
        {isEnglish ? <HeaderEnglish /> : <Header />}

        {/* Main Content */}
        <Box
          as="main"
          flex="1" // 남는 공간 채움
          paddingTop="100px"
        >
          {children}
        </Box>

        {/* Footer */}
        {isEnglish ? <FooterEnglish /> : <Footer />}
      </Flex>
    </ThemeProvider>
  );
}
