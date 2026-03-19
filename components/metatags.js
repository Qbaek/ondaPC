/* eslint-disable @next/next/no-css-tags */
import Head from "next/head";
import { CSSReset } from "@chakra-ui/react";

export default function MetaTags() {
  return (
    <>
      <CSSReset />
      <link rel="shortcut icon" href="/images/index.ico"></link>
      <meta
        name="naver-site-verification"
        content="86d5600605414e71dba5217a4975188c574b1c8e"
      />
      <meta
        name="naver-site-verification"
        content="86d5600605414e71dba5217a4975188c574b1c8e"
      />

      <meta name="msvalidate.01" content="E9D30A680E7796E0689CADC22004A814" />
      <meta
        name="google-site-verification"
        content="-rTyGRPETAtnoK6e4TpSm2fMU261BYXD9VUO6gih968"
      />
      <meta name="robots" content="index,follow" />
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR&display=swap"
        rel="stylesheet"
      />
    </>
  );
}
