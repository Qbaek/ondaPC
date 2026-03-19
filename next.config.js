const moduleExports = {
  reactStrictMode: false,
  env: {
    PANDA_LIVE_URL: process.env.PANDA_LIVE_URL,
    PANDA_TEST_URL: "http://localhost:8080",
    MASTER_URL: process.env.MASTER_URL,
    SEARCH_API_URL: process.env.SEARCH_API_URL,
    PANDA_API_URL: process.env.PANDA_API_URL,
    ONDA_API_URL: process.env.ONDA_API_URL,
    PANDA_CDN_API_URL: process.env.PANDA_CDN_API_URL,
    ONDA_PC_URL: process.env.ONDA_PC_URL,
    OLD_PANDA_URL: "https://old.pandaparts.co.kr",
    KAKAO: {
      API_BASE_ADDR: "https://kauth.kakao.com",
      API_KEY: "e61ab016eead512d8d0667e5184344a8",
    },
    NEXT_PUBLIC_GA_ID: "G-16RQN98N2K",
    APP_ENV: process.env.APP_ENV,
    INI_MID1: process.env.INI_MID1,
    INI_MKEY1: process.env.INI_MKEY1,
    INI_MID2: process.env.INI_MID2,
    INI_MKEY2: process.env.INI_MKEY2,
    PRICE_CHANGE: 100,
  },
};

module.exports = moduleExports;
