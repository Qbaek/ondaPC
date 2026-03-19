/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @next/next/no-html-link-for-pages */

import React, { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/router";
import { GetCookie } from "../../provider/common";
import { authLogoutEn, decodeToken } from "../../provider/auth";
import Swal from "sweetalert2";

export default function TheHomeProtector() {
  const goodsImgRef = useRef(null);
  const videoImgRef = useRef(null);
  const searchImgRef = useRef(null);
  const numberingRef = useRef(null);
  const numberingExRef = useRef(null);
  const indicatorRef = useRef(null);
  const menuRef = useRef(null);
  const videoRef = useRef(null); // 비디오 요소에 대한 참조 추가
  const animationFrameRef = useRef(null);
  const submitRfqRef = useRef(null);
  const [isVideoVisible, setIsVideoVisible] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const [isNumberingVisible, setIsNumberingVisible] = useState(false);
  const [isNumberingExVisible, setIsNumberingExVisible] = useState(false);

  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const [currentAudienceIndex, setCurrentAudienceIndex] = useState(0);
  const [isChanging, setIsChanging] = useState(false);
  const [videoCurrentTime, setVideoCurrentTime] = useState(0);
  const [isVideoSectionVisible, setIsVideoSectionVisible] = useState(true);

  // 텍스트 배열
  const [language, setLanguage] = useState("close");
  const [korean, setKorean] = useState("Korean");
  const [isLogin, setIsLogin] = useState(false);

  // 뉴스레터 이메일 상태 추가
  const [newsletterEmail, setNewsletterEmail] = useState("");

  // 뉴스레터 폼 제출 처리
  const handleNewsletterSubmit = async (e) => {
    e.preventDefault(); // 폼 기본 제출 동작 방지

    if (!newsletterEmail || newsletterEmail.trim() === "") {
      Swal.fire("Please enter your email.");
      return;
    }

    // 간단한 이메일 유효성 검사
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(newsletterEmail)) {
      Swal.fire("Please enter a valid email address.");
      return;
    }

    // 뉴스레터 구독 데이터 준비
    const newsletterData = {
      email: newsletterEmail,
    };

    try {
      const axios = require("axios").default;

      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/sendgrid/newsletter`,
        newsletterData
      );

      if (res.data.status === 200) {
        Swal.fire("Thank you for subscribing to our newsletter!").then(() => {
          setNewsletterEmail(""); // 입력 필드 초기화
        });
      } else {
        Swal.fire(
          "There was an issue with your subscription. Please try again."
        );
      }
    } catch (error) {
      console.error("Newsletter subscription error:", error);
      Swal.fire(
        "There was an error subscribing to the newsletter. Please try again later."
      );
    }
  };

  // 이메일 입력 핸들러
  const handleNewsletterEmailChange = (e) => {
    setNewsletterEmail(e.target.value);
  };

  const transferPage = async () => {
    if (pathname === "/en/dashboard") {
      window.location.href = "/dashboard";
    } else if (pathname === "/en/quotation/quotation_reply_list_en") {
      window.location.href = "/quotation/quotation_reply_list";
    } else if (pathname === "/en/quotation/quotation_condition_en") {
      window.location.href = "/quotation/quotation_conditions";
    } else if (pathname === "/en/order/order_admin_en") {
      window.location.href = "/order/order_admin";
    } else if (pathname === "/en/order/release_admin_en") {
      window.location.href = "/order/release_admin";
    } else if (pathname === "/en/order/purchase_admin_en") {
      window.location.href = "/order/purchase_admin";
    } else if (pathname === "/en/policy/service") {
      window.location.href = "/policy/service";
    } else if (pathname === "/en/policy/privacy") {
      window.location.href = "/policy/privacy";
    } else if (pathname === "/en/auth/login") {
      window.location.href = "/auth/login";
    } else if (pathname === "/en/board/register") {
      window.location.href = "/board/register";
    } else if (pathname === "/en/board/register_buyer") {
      window.location.href = "/board/register_buyer";
    } else if (pathname === "/en/purchase/create") {
      window.location.href = "/purchase/create";
    } else if (pathname === "/en/purchase/lists") {
      window.location.href = "/purchase/lists";
    } else if (pathname === "/en/purchase/market") {
      window.location.href = "/purchase/market";
    } else if (pathname === "/en/purchase/request") {
      window.location.href = "/purchase/request";
    } else if (pathname === "/en/purchase/purchase") {
      window.location.href = "/purchase/purchase";
    } else if (pathname === "/en/purchase/order_detail") {
      const newUrl = asPath.replace(/^\/en/, "");
      window.location.href = newUrl;
    } else if (pathname === "/en/purchase/detail") {
      const newUrl = asPath.replace(/^\/en/, "");
      window.location.href = newUrl;
    } else if (pathname === "/en/purchase/order_lists") {
      const newUrl = asPath.replace(/^\/en/, "");
      window.location.href = newUrl;
    } else if (pathname === "/en/inventory/make") {
      window.location.href = "/inventory/make";
    } else if (pathname === "/en/inventory/goods") {
      window.location.href = "/inventory/goods";
    } else if (pathname === "/en/mypage/modify") {
      window.location.href = "/mypage/modify";
    } else if (pathname === "/en/mypage/company") {
      window.location.href = "/mypage/company";
    } else if (pathname === "/en/cart/view") {
      window.location.href = "/cart/view";
    } else if (pathname === "/en/cart/quote_cart") {
      window.location.href = "/cart/quote_cart";
    } else if (pathname === "/en/cart/quote_done") {
      window.location.href = `/cart/quote_done${window.location.search}${window.location.hash}`;
    } else if (pathname === "/en/auth/reset_password") {
      window.location.href = `/auth/reset_password${window.location.search}${window.location.hash}`;
    } else if (pathname === "/en/marketplace/market") {
      window.location.href = `/marketplace/market`;
    } else if (pathname === "/en") {
      window.location.href = "/ko";
    } else if (pathname === "/en/marketplace/[code]") {
      const newUrl = asPath.replace(/^\/en/, "");
      window.location.href = newUrl;
    } else {
      window.location.href = "/";
    }
  };

  const { pathname, asPath } = useRouter();
  const middlePathName = pathname.split("/")[1];

  const _openModal = async () => {
    if (language === "close") {
      setLanguage("open");
    } else if (language === "open") {
      setLanguage("close");
    }
  };

  async function isLoginCheck() {
    const isLogin = await GetCookie("isOndaPartsLogin");
    if (isLogin !== "undefined") {
      setIsLogin(Number(isLogin));
      if (isLogin == 1) {
        const token = await GetCookie("ondaPcToken");
        const tokenInfo = await decodeToken(token);
      }
    }
  }

  const _goToKorean = async () => {
    setKorean("English");
  };

  // 3초마다 바뀔 대상 텍스트 배열
  const targetAudiences = [
    "Buyers",
    "Suppliers",
    "Manufacturers",
    "Research institutions",
  ];

  // 각 텍스트의 시작 시간(초) 정의 - 비디오 타임라인에 맞춤
  const textStartTimes = [0, 5.5, 11, 16.5];

  // 텍스트 변경 타이밍을 처리하는 함수
  const updateTextBasedOnVideoTime = useCallback(
    (currentTime) => {
      // 현재 시간이 루프되는 경우를 처리 (비디오가 반복 재생되는 경우)
      const videoLength = videoRef.current?.duration || 22; // 비디오 길이(초), 정확한 값을 모르면 적절한 값으로 설정
      const normalizedTime = currentTime % videoLength;

      // 현재 시간에 따라 표시할 텍스트 결정
      let newIndex = 0;

      for (let i = textStartTimes.length - 1; i >= 0; i--) {
        if (normalizedTime >= textStartTimes[i]) {
          newIndex = i;
          break;
        }
      }

      // 마지막 텍스트의 경우 다음 루프의 첫 텍스트로 전환되는 시점 처리
      if (
        newIndex === textStartTimes.length - 1 &&
        normalizedTime >= videoLength - 0.5
      ) {
        // 전환 시간 여유 (0.5초)
        newIndex = 0;
      }

      // 텍스트가 변경될 때만 상태 업데이트 및 애니메이션 적용
      if (newIndex !== currentAudienceIndex) {
        // 텍스트 변경 효과 적용
        setIsChanging(true);

        // 약간의 딜레이 후 새 텍스트 표시
        setTimeout(() => {
          setCurrentAudienceIndex(newIndex);
          setIsChanging(false);
        }, 300);
      }
    },
    [currentAudienceIndex]
  );

  // 비디오 시간 모니터링 함수
  const monitorVideoTime = useCallback(() => {
    if (!videoRef.current || !isVideoSectionVisible) return;

    const updateTime = () => {
      if (videoRef.current) {
        const currentTime = videoRef.current.currentTime;
        setVideoCurrentTime(currentTime);
        updateTextBasedOnVideoTime(currentTime);

        // 디버깅용 로그
        // console.log(
        //   "비디오 시간:",
        //   currentTime,
        //   "현재 텍스트:",
        //   targetAudiences[currentAudienceIndex]
        // );

        // 다음 프레임에서 다시 호출
        animationFrameRef.current = requestAnimationFrame(updateTime);
      }
    };

    // 애니메이션 프레임 시작
    animationFrameRef.current = requestAnimationFrame(updateTime);

    // 클린업 함수 반환
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [
    isVideoSectionVisible,
    targetAudiences,
    updateTextBasedOnVideoTime,
    currentAudienceIndex,
  ]);

  // 비디오 섹션 가시성 관찰
  useEffect(() => {
    isLoginCheck();
    const videoSectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          // 비디오 섹션이 화면에 보이는지 여부 설정
          setIsVideoSectionVisible(entry.isIntersecting);

          // 비디오 섹션이 보이면 시간 모니터링 시작, 아니면 중지
          if (entry.isIntersecting) {
            monitorVideoTime();
          } else if (animationFrameRef.current) {
            cancelAnimationFrame(animationFrameRef.current);
          }
        });
      },
      {
        threshold: 0.2, // 20% 이상 화면에 보일 때 감지
      }
    );

    // 비디오 섹션 요소 감지
    const videoSection = document.querySelector(".onda_vid");
    if (videoSection) {
      videoSectionObserver.observe(videoSection);
    }

    return () => {
      if (videoSection) {
        videoSectionObserver.unobserve(videoSection);
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [monitorVideoTime]);

  // 비디오 이벤트 리스너 설정
  useEffect(() => {
    if (videoRef.current) {
      // 비디오 로드 완료 이벤트
      const handleVideoLoaded = () => {
        console.log("비디오 로드됨, 총 길이:", videoRef.current.duration);
        // 비디오가 로드된 후 시간 모니터링 시작
        if (isVideoSectionVisible) {
          monitorVideoTime();
        }
      };

      // 비디오 재생 시작 이벤트
      const handlePlay = () => {
        console.log("비디오 재생 시작");
        if (isVideoSectionVisible) {
          monitorVideoTime();
        }
      };

      // 비디오 일시정지 이벤트
      const handlePause = () => {
        console.log("비디오 일시정지");
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };

      // 이벤트 리스너 등록
      videoRef.current.addEventListener("loadedmetadata", handleVideoLoaded);
      videoRef.current.addEventListener("play", handlePlay);
      videoRef.current.addEventListener("pause", handlePause);

      // 클린업
      return () => {
        if (videoRef.current) {
          videoRef.current.removeEventListener(
            "loadedmetadata",
            handleVideoLoaded
          );
          videoRef.current.removeEventListener("play", handlePlay);
          videoRef.current.removeEventListener("pause", handlePause);
        }
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      };
    }
  }, [isVideoSectionVisible, monitorVideoTime]);

  // 페이지 가시성 변화 감지
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // 페이지가 숨겨졌을 때 애니메이션 프레임 취소
        if (animationFrameRef.current) {
          cancelAnimationFrame(animationFrameRef.current);
        }
      } else if (isVideoSectionVisible) {
        // 페이지가 다시 보이고 비디오 섹션이 보이는 경우 시간 모니터링 재시작
        monitorVideoTime();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVideoSectionVisible, monitorVideoTime]);

  // 기존 IntersectionObserver (애니메이션 효과용)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (entry.target === videoImgRef.current) {
              setIsVideoVisible(true);
            } else if (entry.target === searchImgRef.current) {
              setIsSearchVisible(true);
            } else if (entry.target === numberingRef.current) {
              setIsNumberingVisible(true);
            } else if (entry.target === numberingExRef.current) {
              setIsNumberingExVisible(true);
            } else if (entry.target === menuRef.current) {
              setIsMenuVisible(true);
            } else if (entry.target === submitRfqRef.current) {
              setIsNumberingVisible(true);
              observer.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold: 0.1, // 더 일찍 반응하기 위해 threshold 값을 조정할 수도 있습니다.
      }
    );

    if (videoImgRef.current) observer.observe(videoImgRef.current);
    if (searchImgRef.current) observer.observe(searchImgRef.current);
    if (numberingRef.current) observer.observe(numberingRef.current);
    if (numberingExRef.current) observer.observe(numberingExRef.current);
    if (goodsImgRef.current) observer.observe(goodsImgRef.current);
    if (menuRef.current) observer.observe(menuRef.current);
    if (indicatorRef.current) {
      observer.observe(indicatorRef.current);
    }
    if (submitRfqRef.current) {
      observer.observe(submitRfqRef.current);
    }

    return () => {
      if (videoImgRef.current) observer.unobserve(videoImgRef.current);
      if (searchImgRef.current) observer.unobserve(searchImgRef.current);
      if (numberingRef.current) observer.unobserve(numberingRef.current);
      if (numberingExRef.current) observer.unobserve(numberingExRef.current);
      if (goodsImgRef.current) observer.unobserve(goodsImgRef.current);
      if (menuRef.current) observer.unobserve(menuRef.current);
      if (indicatorRef.current) {
        observer.unobserve(indicatorRef.current);
      }
      if (submitRfqRef.current) {
        observer.unobserve(submitRfqRef.current);
      }
    };
  }, []);

  // 사라짐/나타남 효과를 위한 CSS 스타일
  const fadeStyle = {
    transition: "opacity 0.5s ease",
    opacity: isChanging ? 0 : 1,
    display: "block",
    color: "#9441fa",
    fontWeight: "bold",
    marginTop: "15px", // 위쪽 여백 추가
  };

  const _handleLogout = async () => {
    await authLogoutEn();
  };

  return (
    <>
      <div id="main_protector" className="outer">
        <header id="idx_header">
          <div>
            <div className="idx_header_lft">
              <a href="/">
                <img
                  src="../../images/onda_buy_logo_1.png"
                  width="180px"
                  height="auto"
                  alt=""
                />
              </a>
            </div>
            <div className="idx_header_rt">
              <div>
                {isLogin === 1 ? (
                  <>
                    <div className="idx_rt_li">
                      <a href="/en/dashboard">
                        <i className="xi-layout-snb-o"></i>
                        <span>Dashboard</span>
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="idx_rt_li">
                      <a href="/en/auth/login">
                        <i className="xi-log-in"></i>
                        <span>Sign In</span>
                      </a>
                    </div>
                    <div className="idx_rt_li">
                      <a href="/en/board/register">
                        <i className="xi-user"></i>
                        <span>Sign Up</span>
                      </a>
                    </div>
                  </>
                )}
                <div className="idx_rt_li">
                  {korean === "Korean" ? (
                    <button
                      className=" header_transfer_lang"
                      onClick={_openModal}
                    >
                      <i className="xi-globus"></i>
                      <span>EN</span>
                      {language === "open" ? (
                        <>
                          <div>
                            <div className="transKo_En" onClick={_goToKorean}>
                              <div>
                                <span>EN</span>
                                <span>ㅣ</span>
                                <span>English</span>
                                <i className="xi-check-thin"></i>
                              </div>
                            </div>
                            <div className="transKo_Ko" onClick={transferPage}>
                              <div>
                                <span>KO</span>
                                <span>ㅣ</span>
                                <span>한국어</span>
                                <i className="xi-check-thin"></i>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : language === "close" ? (
                        ""
                      ) : (
                        ""
                      )}
                    </button>
                  ) : korean === "English" ? (
                    <button
                      className=" header_transfer_lang"
                      onClick={_openModal}
                    >
                      <i className="xi-globus"></i>
                      <span>EN</span>
                      {language === "open" ? (
                        <>
                          <div>
                            <div className="transKo_Ko">
                              <div>
                                <span>EN</span>
                                <span>ㅣ</span>
                                <span>English</span>
                                <i className="xi-check-thin"></i>
                              </div>
                            </div>
                            <div className="transKo_En" onClick={_goToKorean}>
                              <div onClick={transferPage}>
                                <span>KO</span>
                                <span>ㅣ</span>
                                <span>한국어</span>

                                <i className="xi-check-thin"></i>
                              </div>
                            </div>
                          </div>
                        </>
                      ) : language === "close" ? (
                        ""
                      ) : (
                        ""
                      )}
                    </button>
                  ) : (
                    ""
                  )}
                </div>

                {isLogin === 1 ? (
                  <>
                    <div className="idx_rt_li">
                      <button onClick={() => _handleLogout()}>
                        <i className="xi-log-out"></i>
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </>
                ) : (
                  ""
                )}
              </div>
            </div>
          </div>
        </header>
        <section className="onda_vid">
          <div className="onda_vid_wrap">
            <div
              ref={videoImgRef}
              className={`onda_video_ex ${isVideoVisible ? "animate" : ""}`}
            >
              <div>
                {" "}
                <h1>
                  <span>We're an Electronic Components Marketplace for</span>
                  <span style={fadeStyle}>
                    {targetAudiences[currentAudienceIndex]}
                  </span>
                </h1>
                <p>
                  Ondaparts provides trusted data and networking solutions to
                  transform how you work in the global electronic components
                  market.
                  <br />
                </p>
                <a href="/en/auth/login">Sign In</a>
              </div>
            </div>
            <div className="onda_tridge_vid">
              <video ref={videoRef} autoPlay loop muted>
                <source src="/video/ondaparts_global_low.mp4" />
              </video>
            </div>
          </div>
        </section>
        <section className="onda_menu_section">
          <div>
            <div className="onda_menu_row">
              <div
                className={`onda_menu_tit ${isMenuVisible ? "animate" : ""}`}
                ref={menuRef}
              >
                <h3>
                  Built by Us, <br /> Cared for <br />
                  by Us
                </h3>

                <p>
                  We have built an integrated solution for sales, purchase, and
                  inventory management that makes it easy to buy and sell
                  electronic components.
                  <br />
                  <br />
                  Connect with verified buyers and suppliers, streamline your
                  trading process, and unlock new opportunities-all in one
                  powerful solution.
                </p>
              </div>
              <div className="onda_menu_img">
                <div>
                  <div className="onda_menu_img_li">
                    <h3>Sales</h3>
                  </div>
                  <div className="onda_menu_img_li">
                    <h3>Purchase</h3>
                  </div>
                  <div className="onda_menu_img_li">
                    <h3>Inventory</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="onda_intro_number_section">
          <div className="onda_intro_number_row">
            <div>
              <div
                className={`intro_number_li intro_number_ex ${
                  isNumberingExVisible ? "animate" : ""
                }`}
                ref={numberingExRef}
              >
                <h3 className="intro_number_li_tit">
                  Designed for today's global market, <br /> our marketplace
                  solution <br /> enables seamless trade and growth
                </h3>
                <h3 className="intro_number_li_tit intro_number_li_tit_m">
                  Designed for <br /> today's global market, <br /> our
                  marketplace solution enables <br /> seamless trade and growth
                </h3>
                <span>
                  Ondaparts connects you to a worldwide network of buyers <br />{" "}
                  and suppliers, enabling seamless and secure trading. <br />{" "}
                  Expand your reach and accelerate growth <br /> in the global
                  electronic components marketplace.
                </span>
              </div>
              <div
                className={`intro_number_li create_rfq_number ${
                  isNumberingExVisible ? "animate-count" : ""
                }`}
              >
                <h3 ref={numberingExRef}>2,300,000+</h3>
                <p>Create RFQs</p>
              </div>
              <div
                className={`intro_number_li submit_rfq_number ${
                  isNumberingVisible ? "animate-count" : ""
                }`}
              >
                <h3 ref={numberingExRef}>2,000,000+</h3>
                <p>Submit Quotes</p>
              </div>
              <div
                className={`intro_number_li total_orders_number ${
                  isNumberingVisible ? "animate-count" : ""
                }`}
                ref={submitRfqRef}
              >
                <h3 ref={indicatorRef}>1,500,000+</h3>
                <p>Total Orders</p>
              </div>
              <div
                className={`intro_number_li hit_rate_number ${
                  isNumberingVisible ? "animate-count" : ""
                }`}
                ref={numberingRef}
              >
                <h3 ref={indicatorRef}>75%</h3>
                <p>Hit Rate</p>
              </div>
            </div>
            <div className="intro_number_btns">
              <div>
                <a
                  href={
                    isLogin === 1
                      ? "/en/purchase/create"
                      : "/en/auth/login?before=/en/purchase/create"
                  }
                >
                  Create RFQ
                </a>

                <a
                  href={
                    isLogin === 1
                      ? "/en/quotation/quotation_reply_list_en"
                      : "/en/auth/login?before=/en/quotation/quotation_reply_list_en"
                  }
                >
                  Submit Quotes
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="onda_into_section">
          <div
            className={`onda_intro_wrap ${isSearchVisible ? "animate" : ""}`}
            ref={searchImgRef}
          >
            <div className="onda_intro_ex">
              <h1>
                Explore and purchase with confidence
                <br /> using supplier inventory data
                <br /> on a marketplace built for trust
                <div className="onda_intro_btns">
                  <a href="/en/board/contact">Contact Sales</a>
                  <a
                    href={
                      isLogin === 1
                        ? "/en/mypage/company"
                        : "/en/auth/login?before=/en/mypage/company"
                    }
                  >
                    Start your verification
                  </a>
                </div>
              </h1>
              <h1 className="onda_intro_ex onda_intro_ex_h1_m">
                Explore and purchase with confidence using <br /> supplier
                inventory data
                <br /> on a marketplace <br /> built for trust
                <div className="onda_intro_btns">
                  <a href="/en/auth/login">Contact Sales</a>
                  <a
                    href={
                      isLogin === 1
                        ? "/en/mypage/company"
                        : "/en/auth/login?before=/en/mypage/company"
                    }
                  >
                    Start your verification
                  </a>
                </div>
              </h1>
              <p>
                Only verified suppliers can upload inventory, ensuring quality
                and reliability through a strict verification process.
                <br />
                Create an account or Sign in and get verified to continue
                browsing.
              </p>
            </div>
          </div>
          <div className="into_bg_en"></div>
        </section>
        <section className="onda_recommend_register">
          <div>
            <div className="onda_register_tit">
              <h3>Newsletter</h3>
              <p>
                Get the latest updates on new suppliers, special offers, and
                industry insights delivered to your inbox.
              </p>
            </div>
            <div className="onda_register_form">
              <form onSubmit={handleNewsletterSubmit}>
                <input
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={handleNewsletterEmailChange}
                  type="email" // 이메일 타입 지정
                />
                <button type="submit">Subscribe</button>
              </form>
            </div>
          </div>
        </section>
        <footer className="onda_intro_footer">
          <div className="onda_footer_container">
            <div className="onda_footer_lft">
              <div className="onda_footer_logo">
                <img
                  src="../images/onda_buy_logo_1.png"
                  alt="ondaparts logo"
                  width="160px"
                  height="auto"
                />
                <p>
                  5F, DI Tower Buliding, <br />
                  15, Teheran-ro 82-gil, <br />
                  Gangnam-gu, Seoul, Republic of Korea
                  <br />
                  <br />© 2025 All rights reserved
                </p>
              </div>
            </div>
            <div className="onda_footer_rt">
              <div>
                <div className="onda_footer_menu_li">
                  <h3>Purchase</h3>
                  <ul>
                    <li>RFQ Mgmt</li>
                    <li>
                      <a href="/en/auth/login?before=/en/purchase/create">
                        Create RFQ
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/purchase/lists?type=p_es_id&keyword=&page=1">
                        My RFQ
                      </a>
                    </li>
                  </ul>
                  <ul>
                    <li>Purchase Mgmt</li>
                    <li>
                      <a href="/en/auth/login?before=/en/purchase/order_lists?page=1">
                        Confirm Order
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/purchase/purchase">
                        Purchase Status
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="onda_footer_menu_li">
                  <h3>Sales</h3>
                  <ul>
                    <li>Quote Mgmt</li>
                    <li>
                      <a href="/en/auth/login?before=/en/quotation/quotation_reply_list_en">
                        Submit Quote
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/quotation/quotation_condition_en">
                        Quote Status
                      </a>
                    </li>
                  </ul>
                  <ul>
                    <li>Sales Mgmt</li>
                    <li>
                      <a href="/en/auth/login?before=/en/order/order_admin_en">
                        Order
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/order/release_admin_en">
                        Release
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/order/purchase_admin_en">
                        Sales Status
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="onda_footer_menu_li">
                  <h3>Inventory</h3>
                  <ul>
                    <li>Inventory Mgmt</li>
                    <li>
                      <a href="/en/auth/login?before=/en/inventory/make">
                        Register
                      </a>
                    </li>
                    <li>
                      <a href="/en/auth/login?before=/en/inventory/goods">
                        Inventory Status
                      </a>
                    </li>
                  </ul>
                  <ul></ul>
                  <div className="onda_footer_market">
                    <a href="/en/auth/login?before=/en/marketplace/market">
                      Marketplace
                    </a>
                  </div>
                  <div className="onda_footer_terms">
                    <a href="/en/policy/service">Terms</a>
                  </div>
                  <div className="onda_footer_privacy">
                    <a href="/en/policy/privacy">Privacy</a>
                  </div>
                  <div className="onda_footer_about">
                    <a
                      href="https://partsgo.co.kr/intro"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      About Partsgo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
