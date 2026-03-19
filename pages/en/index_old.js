/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @next/next/no-html-link-for-pages */
import {
  Text,
  Input,
  Button,
  Checkbox,
  Stack,
  Center,
  Link,
  Box,
  Wrap,
  WrapItem,
} from "@chakra-ui/react";
// import IndexLayout from "../../components/index_layout_english";
import BaseLayout from "../../components/base_layout_global";

import React, { useState, useEffect, useCallback } from "react";
import style from "../../styles/Home.module.css";
import { useRouter } from "next/router";
import { authLogin, decodeTokenParameter } from "../../provider/auth";
import { SetToken, SetCookie, GetCookie } from "../../provider/common";
import Swal from "sweetalert2";

export default function englishHome() {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { before } = router.query;
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState("close");
  const [korean, setKorean] = useState("English");
  useEffect(() => {
    const checkLogin = async () => {
      if ((await GetCookie("isOndaPartsLogin")) === "1") {
        window.location.replace("/en/dashboard");
      }
    };
    checkLogin();
  }, []);

  const _handleSubmit = async () => {
    //로그인 검증하는 로딩하는 부분 띄우기
    //중복 클릭 방지등
    setIsLoading(true);
    //로그인 빈칸 검증
    if (email !== "" || password !== "") {
      const auth = await authLogin(email.trim(), password.trim());
      if (auth.status === 201) {
        await setIsLoading(true);
        await SetToken(auth.access_token);
        await SetCookie("isOndaPartsLogin", 1);
        const user_role = await getUserRole(auth.access_token);

        //장바구니 숫자 최신화
        if (before == null) {
          if (user_role === "seller") {
            window.location.replace("/en/dashboard");
          }
          if (user_role === "buyer") {
            window.location.replace("/en");
          }
        } else {
          // 이전페이지로 이동
          window.location.replace(before);
        }
      } else {
        setIsLoading(true);
        Swal.fire("Incorrect email or password. Please try again.");
      }
    } else {
      Swal.fire("Please enter your login information.");
    }
  };

  const getUserRole = async (access_token) => {
    const result = await decodeTokenParameter(access_token);
    return result.payload.role;
  };

  const keyPressLogin = (e) => {
    if (e.key === "Enter") {
      _handleSubmit();
    }
  };

  // input state 함수
  const handleEmail = useCallback((e) => {
    setEmail(e.target.value);
  });
  const handlepassword = useCallback((e) => {
    setPassword(e.target.value);
  });

  const _openModal = async () => {
    if (language === "close") {
      setLanguage("open");
    } else if (language === "open") {
      setLanguage("close");
    }
  };

  const _goToKorean = async () => {
    setKorean("Korean");
  };
  return (
    <BaseLayout>
      <div className={style.main_content}>
        <section className={style.main_1st_global}>
          <article className={style.main_vid}>
            <video autoPlay loop muted>
              <source src="/video/onda_vid.mp4" />
            </video>
          </article>
          <article className={style.main_title}>
            <div className={style.main_center}>
              <h1>Electronic Parts Online Sourcing Solutions</h1>
              <p>
                Ondaparts helps businesses effectively <br />& safely source
                electronic components from global markets.
              </p>{" "}
              <br />
              <div className={style.main_3st_global_btn}>
                <Box className="base_container" w="400px!important" h="400px">
                  {korean === "English" ? (
                    <button className="transKo" onClick={_openModal}>
                      <i className="xi-globus"></i>EN
                      {language === "open" ? (
                        <div>
                          <div className="transKo_Ko">
                            <a href="/en">
                              <span>EN</span>
                              <span>ㅣ</span>
                              <span>English</span>
                              <i className="xi-check-thin"></i>
                            </a>
                          </div>
                          <div className="transKo_En" onClick={_goToKorean}>
                            <a href="/">
                              <span>KO</span>
                              <span>ㅣ</span>
                              <span>한국어</span>
                              <i className="xi-check-thin"></i>
                            </a>
                          </div>
                        </div>
                      ) : language === "close" ? (
                        ""
                      ) : (
                        ""
                      )}
                    </button>
                  ) : korean === "Korean" ? (
                    <button className="transKo" onClick={_openModal}>
                      <i className="xi-globus"></i>KO
                    </button>
                  ) : (
                    ""
                  )}

                  <Stack spacing={1} width={400}>
                    <Text>Email</Text>
                    <Input
                      variant="outline"
                      id="id"
                      name="email"
                      placeholder="example@ondaparts.com"
                      marginTop="2"
                      padding="6"
                      value={email}
                      onChange={handleEmail}
                      onKeyPress={keyPressLogin}
                    />
                  </Stack>
                  <Stack spacing={1} width={400} marginTop={5}>
                    <Text>PassWord</Text>
                    <Input
                      variant="outline"
                      placeholder="Enter a password"
                      id="password"
                      name="password"
                      padding="6"
                      type={"password"}
                      value={password}
                      onChange={handlepassword}
                      onKeyPress={keyPressLogin}
                    />
                  </Stack>
                  <Stack spacing={4} direction="row" align="center">
                    <Button
                      size="lg"
                      width="100%"
                      padding="7"
                      marginTop={5}
                      fontSize="16"
                      letterSpacing="-1px"
                      onClick={() => _handleSubmit()}
                      onKeyPress={() => keyPressLogin()}
                      bg="#2D2E49"
                      color="#fff"
                    >
                      Sign In
                    </Button>
                  </Stack>
                  <Box bg="fff" h="50" color="000">
                    <Link
                      href="/en/auth/req_password"
                      margin="10px auto 5px"
                      display="block"
                      align="center"
                    >
                      {" "}
                      Forgot your password?{" "}
                    </Link>{" "}
                    {/* |{" "} */}
                    <Box margin="5px 0" display="block" align="left">
                      {" "}
                      Don't have account?{" "}
                      <Link href="/en/board/register">
                        <Text as="u" fontWeight="bold">
                          Sign-up
                        </Text>
                      </Link>
                    </Box>
                  </Box>
                </Box>
              </div>
            </div>
          </article>
          <div className={style.main_vid_bg}></div>
        </section>
      </div>
    </BaseLayout>
  );
}
