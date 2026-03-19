import "../styles/globals.css";
import nookies from "nookies";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import { useRouter } from "next/router";
import React, { useEffect } from "react";
import { RecoilRoot } from "recoil";
import { NextSeo } from "next-seo";
import "../styles/customer/customer.css";
import "../styles/customer/rfq.css";
import "../styles/customer/test.css";
import "../styles/customer/base.css";
import "../styles/customer/xeicon.css";
import "../styles/customer/xeicon.min.css";
import "../styles/protector.css";
import "../styles/viewport.css";
import { NotificationProvider } from "../provider/notificationContext"; // ✅ 1. 알림 개수

config.autoAddCss = false;

const cookieOptions = {
  path: "/",
  sameSite: "none",
  maxAge: 365 * 24 * 60 * 60,
  secure: true,
};

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  // title이 제공되지 않았을때 기본으로 사용할 제목
  const defaultTitle = "OnDaParts";

  const titleName = "OnDaParts - Electronic Parts Online Sourcing Solutions";

  const keywords = router.pathname.includes("/en")
    ? "ondaparts, Electronic Components, pandaparts ecommerce platform, ondaparts sourcing platform, quoting service, electronic components distributor, octopart, findchips, digikey, mouser, arrow, future, element14, verical, tti, Rochester, broker forum, ic source, TI, TE, XILINX, INTEL, ALTERA, Amphenol, IDT, ON SEMI, Infineon, NXP, Analog Devices, Harting, Nvdia, Raspberry pi, Arduino, DF Robot, Sparkfun"
    : "온다파츠, 전자부품 견적 서비스, 전자부품 글로벌 소싱, 전자 부품 견적, 전자부품 재고 공유, 전자부품 재고 공유 솔루션, 전자부품 판매, 전자부품 구매, 전자부품 대리점, 전자부품 판매자 전용 맞춤형 대시보드, 전자부품 쇼핑몰, 전자부품 글로벌 판매, octopart, findchips, allparts, 올파츠, mouser, 디지키, digikey, 애로우, Arrow, 디바이스마트, 엘레파츠, 아이씨뱅크, 아이씨뱅큐, TI, TE, XILINX, INTEL, ALTERA, IDT, ON SEMI, Infineon, Analog Devices, Nvdia, 젯슨나노, 라즈베리파이, Raspberry pi, 아두이노, Arduino, DF Robot, Sparkfun";

  const description = router.pathname.includes("/en")
    ? "Ondaparts provides suppliers in the electronic components market with a cutomized dashboard for premium quoting services."
    : "온다파츠, 전자부품 마켓의 셀러를 위한 온라인 소싱 플랫폼 서비스, 전자부품 견적 서비스, 전자부품 재고 공유, 전자부품 판매자 전용 맞춤형 대시보드";

  const canonical = router.pathname.includes("/en")
    ? "https://www.ondaparts.com/en"
    : "https://www.ondaparts.com/";

  const openGraph = router.pathname.includes("/en")
    ? {
        type: "website",
        locale: "en_US",
        url: "https://www.ondaparts.com/en",
        site_name: "ondaparts",
        title: "ondaparts",
        description:
          "Ondaparts provides suppliers in the electronic components market with a cutomized dashboard for premium quoting services.",
      }
    : {
        type: "website",
        locale: "ko_KR",
        url: "https://www.ondaparts.com/",
        site_name: "온다파츠",
        title: "온다파츠",
        description:
          "온다파츠, 전자부품 마켓의 셀러를 위한 온라인 소싱 플랫폼 서비스, 전자부품 견적 서비스, 전자부품 재고 공유, 전자부품 판매자 전용 맞춤형 대시보드",
      };

  useEffect(() => {
    const handleRouteChange = (url) => {};
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);
  return (
    <>
      <RecoilRoot>
        <NotificationProvider>
          {" "}
          {/* ✅ 2. 감싸주기 */}
          <NextSeo
            title={titleName}
            defaultTitle={defaultTitle}
            description={description}
            additionalMetaTags={[
              {
                name: "keywords",
                content: keywords,
              },
            ]}
            openGraph={openGraph}
            canonical={canonical}
            languageAlternates={[
              { href: "https://www.ondaparts.com/en", hrefLang: "en-US" },
              { href: "https://www.ondaparts.com", hrefLang: "ko-KR" },
              { href: "https://www.ondaparts.com/en", hrefLang: "x-default" }, // 영어 버전을 기본으로 설정
            ]}
          />
          <Component {...pageProps} />
        </NotificationProvider>
      </RecoilRoot>
    </>
  );
}

MyApp.getInitialProps = async (context) => {
  const { ctx, Component } = context; // next에서 넣어주는 context
  let pageProps = {};

  const { token, isLogin } = nookies.get(ctx);
  if (Component.getInitialProps) {
    pageProps = await Component.getInitialProps(ctx);
  }

  return { pageProps };
};

export default MyApp;
