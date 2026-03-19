import { Html, Head, Main, NextScript } from "next/document";
import MetaTags from "../components/metatags";

export default function Document() {

  return (
    <Html>
      <Head>
        <MetaTags></MetaTags>
        <link rel="alternate" href="https://www.ondaparts.com/" hrefLang="ko-KR" />
        <link rel="alternate" href="https://www.ondaparts.com/en" hrefLang="en-US" />
        <link rel="alternate" href="https://www.ondaparts.com/en" hrefLang="x-default" /> 
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
