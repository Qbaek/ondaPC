import { ThemeProvider, theme, Box } from "@chakra-ui/react";
import Footer from "./footer";
import Header from "./header";
import React from "react";
import TopButton from "./topBtn";
import { GetCookie } from "../provider/common";
import { useState, useEffect } from "react";

export default function IndexLayout({ children }) {
  const [isLogin, setIsLogin] = useState(0);

  async function isLoginCheck() {
    const token = await GetCookie("ondaPcToken");
    if (!token) {
      setIsLogin(0);
    }
    if (token) {
      setIsLogin(1);
    }
  }
  useEffect(() => {
    isLoginCheck();
  }, []);

  return (
    <>
      <ThemeProvider theme={theme}>
        {isLogin == 0 ? <TopButton /> : ""}

        <Header />
        <Box
          style={{
            paddingTop: "100px",
          }}
        >
          <main>{children}</main>
        </Box>
        <Footer />
      </ThemeProvider>
    </>
  );
}
