/* eslint-disable @next/next/no-html-link-for-pages */

import { Box } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell } from "@fortawesome/free-solid-svg-icons";
import {
  getTranslation,
  detectLanguage,
} from "../components/common/translations";
import { GetCookie } from "../provider/common";
import { authLogout, decodeToken, changeRead } from "../provider/auth";
import { useNotification } from "../provider/notificationContext";
import Swal from "sweetalert2";
import nookies from "nookies";

const axios = require("axios").default;
const cookies = nookies.get(null);
const userData =
  cookies.ondapartsData === undefined
    ? { username: "", companyname: "" }
    : JSON.parse(cookies.ondapartsData);

function formatCompanyName(name) {
  if (!name) return "";

  const hanguel = /[ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/.test(name); // 한글 여부 검사

  if (hanguel) {
    return name.length > 4 ? name.slice(0, 4) + "..." : name;
  } else {
    return name.length > 8 ? name.slice(0, 7) + "..." : name;
  }
}

export default function Header() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState(userData.username);
  const [companyName, setCompanyName] = useState(userData.companyname);
  const [language, setLanguage] = useState("close");
  const [korean, setKorean] = useState("Korean");
  const [role, setRole] = useState("");
  const lang = detectLanguage(router);

  const [isNavOpen, setIsNavOpen] = useState(false); // 네비게이션 상태
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [bell, setBell] = useState(false);
  const [msg, setMsg] = useState([]);
  const [today, setToday] = useState("");
  const [yesterday, setYesterday] = useState("");
  const {
    notiCount,
    cartCount,
    rfqCount,
    fetchNotiCount,
    fetchCartCount,
    fetchRfqCount,
  } = useNotification(); // ✅ 전역 알림 상태 사용

  async function isLoginCheck() {
    const isLogin = await GetCookie("isOndaPartsLogin");
    if (isLogin !== "undefined") {
      setIsLogin(Number(isLogin));
      if (isLogin == 1) {
        const token = await GetCookie("ondaPcToken");
        const tokenInfo = await decodeToken(token);
        // setUserName(tokenInfo.payload.name);
        // setCompanyName(tokenInfo.payload.company_name);
        //권한 추가
        setRole(tokenInfo.payload.role);
      }
    }
  }

  const { pathname, asPath } = useRouter();
  const isCheckout = asPath.includes("checkout");

  const middlePathName = pathname.split("/")[1];

  const transferPage = async () => {
    if (pathname === "/dashboard") {
      window.location.href = "/en/dashboard";
    } else if (pathname === "/quotation/quotation_reply_list") {
      window.location.href = "/en/quotation/quotation_reply_list_en";
    } else if (pathname === "/board/contact") {
      window.location.href = "/en/board/contact";
    } else if (pathname === "/quotation/quotation_conditions") {
      window.location.href = "/en/quotation/quotation_condition_en";
    } else if (pathname === "/order/order_admin") {
      window.location.href = "/en/order/order_admin_en";
    } else if (pathname === "/order/release_admin") {
      window.location.href = "/en/order/release_admin_en";
    } else if (pathname === "/order/purchase_admin") {
      window.location.href = "/en/order/purchase_admin_en";
    } else if (pathname === "/policy/service") {
      window.location.href = "/en/policy/service";
    } else if (pathname === "/policy/privacy") {
      window.location.href = "/en/policy/privacy";
    } else if (pathname === "/auth/login") {
      window.location.href = "/en/auth/login";
    } else if (pathname === "/board/register") {
      window.location.href = "/en/board/register";
    } else if (pathname === "/purchase/create") {
      window.location.href = "/en/purchase/create";
    } else if (pathname === "/purchase/lists") {
      window.location.href = "/en/purchase/lists";
    } else if (pathname === "/purchase/market") {
      window.location.href = "/en/purchase/market";
    } else if (pathname === "/purchase/request") {
      window.location.href = "/en/purchase/request";
    } else if (pathname === "/purchase/purchase") {
      window.location.href = "/en/purchase/purchase";
    } else if (pathname === "/purchase/order_lists") {
      window.location.href = `/en/` + asPath;
    } else if (pathname === "/purchase/order_detail") {
      window.location.href = `/en/` + asPath;
    } else if (pathname === "/purchase/detail") {
      window.location.href = `/en/` + asPath;
    } else if (pathname === "/inventory/make") {
      window.location.href = "/en/inventory/make";
    } else if (pathname === "/inventory/goods") {
      window.location.href = "/en/inventory/goods";
    } else if (pathname === "/mypage/modify") {
      window.location.href = "/en/mypage/modify";
    } else if (pathname === "/mypage/company") {
      window.location.href = "/en/mypage/company";
    } else if (pathname === "/cart/view") {
      window.location.href = "/en/cart/view";
    } else if (pathname === "/auth/req_password") {
      window.location.href = "/en/auth/req_password";
    } else if (pathname === "/cart/quote_cart") {
      window.location.href = "/en/cart/quote_cart";
    } else if (pathname === "/board/register_complete") {
      window.location.href = "/en/board/register_complete";
    } else if (pathname === "/cart/quote_done") {
      window.location.href = `/en/cart/quote_done${window.location.search}${window.location.hash}`;
    } else if (pathname === "/cart/done") {
      window.location.href = `/en/cart/done${window.location.search}${window.location.hash}`;
    } else if (pathname === "/auth/reset_password") {
      window.location.href = `/en/auth/reset_password${window.location.search}${window.location.hash}`;
    } else if (pathname === "/marketplace/market") {
      window.location.href = `/en/marketplace/market`;
    } else if (pathname === "/mypage/message") {
      window.location.href = `/en/mypage/message`;
    } else if (pathname === "/mypage/address") {
      window.location.href = `/en/mypage/address`;
    } else if (pathname === "/marketplace/[code]") {
      window.location.href = `/en/` + asPath;
    } else {
      window.location.href = "/";
    }
  };

  // 로그아웃 기능
  const _handleLogout = async () => {
    await authLogout();
  };

  useEffect(() => {
    isLoginCheck();
  }, []);

  // 로그인 되었을 때만 알람이 반응을 한다.
  // 안읽음 메시지의 버퍼링 문제로 인해서 분리
  useEffect(() => {
    if (isLogin === 1) {
      fetchNotiCount();
      fetchCartCount();
      fetchRfqCount();
      checkMessage();
    }
  }, [isLogin]);

  const openBell = async () => {
    setBell(!bell);
  };

  const closeBell = async () => {
    setBell(false);
  };

  const checkMessage = async () => {
    let msgUrl =
      process.env.ONDA_API_URL +
      "/api/noti?page=1&offset=3&keyword=&notiStatus=unread&type=&country=kr";
    const msgRes = await axios.get(msgUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    const today = new Date();
    const yyyy = today.getUTCFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0"); // 월은 0부터 시작하므로 +1
    const dd = String(today.getDate()).padStart(2, "0");
    const formattedToday = `${yyyy}-${mm}-${dd}`;
    setToday(formattedToday);

    const yesterdayObj = new Date(today);
    yesterdayObj.setDate(today.getDate() - 1);

    const yyyyY = yesterdayObj.getFullYear();
    const mmY = String(yesterdayObj.getMonth() + 1).padStart(2, "0");
    const ddY = String(yesterdayObj.getDate()).padStart(2, "0");
    const formattedYesterday = `${yyyyY}-${mmY}-${ddY}`;
    setYesterday(formattedYesterday);

    setMsg(msgRes.data.data);
  };

  // 한글 경고창으로 수정
  const handleAlert = () => {
    Swal.fire({
      title: "승인이 필요합니다",
      html: "이 기능은 공급업체 인증을 완료한 후 사용할 수 있습니다.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "인증하기",
      cancelButtonText: "닫음",
    }).then((result) => {
      if (result.isConfirmed) {
        // 승인 요청 페이지로 이동
        window.location.href = "/mypage/company"; // 이동할 URL을 지정하세요
      }
    });
  };

  const _openModal = async () => {
    if (language === "close") {
      setLanguage("open");
    } else if (language === "open") {
      setLanguage("close");
    }
  };

  const _goToKorean = async () => {
    // setKorean("English");
  };

  const toggleNav = () => {
    setIsNavOpen(!isNavOpen);
  };

  const handleMenuClick = (index) => {
    setOpenSubMenu(null); // 최상위 메뉴 클릭 시 하위 메뉴 닫기
    setOpenMenu(openMenu === index ? null : index); // 같은 메뉴 클릭 시 닫기
  };

  const handleSubMenuClick = (index) => {
    setOpenSubMenu(openSubMenu === index ? null : index); // 같은 메뉴 클릭 시 닫기
  };

  return (
    <>
      <Box className="header_wrap">
        <div id="header">
          <div
            className={`header_nav ${isNavOpen ? "open" : ""}`}
            onClick={toggleNav}
          >
            <i className="xi-bars"></i>
          </div>

          <h1 id="header_logo">
            {/* {isLogin === 1 ? (
              <a href="/dashboard">
                <img
                  src="../../images/onda_buy_logo_1.png"
                  width="200px"
                  height="auto"
                />
              </a>
            ) : ( */}
            <a href="/ko">
              <img
                src="../../images/onda_buy_logo_1.png"
                width="200px"
                height="auto"
              />
            </a>
            {/* )} */}
          </h1>

          <div className="header_gnb">
            {isLogin === 1 ? (
              <ul>
                <li>
                  <Box
                    fontWeight={middlePathName === "dashboard" ? "bold" : null}
                  >
                    <Link href="/dashboard">대시보드</Link>
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={middlePathName === "purchase" ? "bold" : null}
                  >
                    <Link href="/purchase/create">구매관리</Link>
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={
                      middlePathName === "quotation" ||
                      middlePathName === "order"
                        ? "bold"
                        : null
                    }
                  >
                    {role === "buyer" ? (
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAlert();
                        }}
                      >
                        판매관리
                      </a>
                    ) : (
                      <Link href="/quotation/quotation_reply_list">
                        판매관리
                      </Link>
                    )}
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={middlePathName === "inventory" ? "bold" : null}
                  >
                    {role === "buyer" ? (
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          handleAlert();
                        }}
                      >
                        재고관리
                      </a>
                    ) : (
                      <Link href="/inventory/make">재고관리</Link>
                    )}
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={
                      middlePathName === "marketplace" ? "bold" : null
                    }
                  >
                    <Link href="/marketplace/market">마켓플레이스</Link>
                  </Box>
                </li>
              </ul>
            ) : (
              ""
            )}
          </div>
          <div className="header_top">
            <div className="header_member">
              <>
                <div className="header_member_name">
                  <>
                    <div className="header_member_welcome">
                      {isLogin === 1 ? (
                        <>
                          <div
                            onClick={openBell}
                            className="open_bell_container"
                          >
                            <i className="xi-bell-o"></i>
                            {notiCount > 999 ? (
                              <span>999+</span>
                            ) : notiCount == 0 ? (
                              ""
                            ) : (
                              <span>{notiCount}</span>
                            )}
                          </div>
                          <div className="name">
                            <b>{formatCompanyName(companyName)}</b>
                            <p>{userName}</p>
                          </div>

                          {bell === true ? (
                            <>
                              {msg.length > 0 ? (
                                <div className="msg_container">
                                  <div className="title">
                                    <h1>Notifications</h1>
                                    <span onClick={closeBell}>x</span>
                                  </div>
                                  <ul>
                                    {msg.map((e, i) => (
                                      <li key={i}>
                                        <button
                                          onClick={() =>
                                            changeRead(
                                              e.link_url_kr,
                                              e.noti_id,
                                              router
                                            )
                                          }
                                        >
                                          <strong>{e.section_kr}</strong>
                                          <span>{e.content_kr}</span>
                                          <>
                                            {e.reg_date.substr(0, 10) ===
                                            today ? (
                                              <b>오늘</b>
                                            ) : e.reg_date.substr(0, 10) ===
                                              yesterday ? (
                                              <b>어제</b>
                                            ) : (
                                              <b>{e.reg_date.substr(0, 10)}</b>
                                            )}
                                          </>
                                        </button>
                                      </li>
                                    ))}
                                  </ul>
                                  <a
                                    className="msg_cont_go_to"
                                    href="/mypage/message"
                                  >
                                    View All
                                  </a>
                                </div>
                              ) : (
                                <div className="no_msg_container">
                                  <div className="title">
                                    <h1>Notifications</h1>
                                    <span onClick={closeBell}>x</span>
                                  </div>
                                  <div className="empty">
                                    <strong>
                                      {getTranslation(lang, "noMessage")}
                                    </strong>
                                    <b>
                                      {getTranslation(lang, "noMessageAdd")}
                                    </b>
                                  </div>
                                  <a
                                    className="msg_cont_go_to"
                                    href="/mypage/message"
                                  >
                                    View All
                                  </a>
                                </div>
                              )}
                            </>
                          ) : (
                            ""
                          )}
                        </>
                      ) : (
                        ""
                      )}
                    </div>
                  </>
                </div>
                <ul className="header_member_menu">
                  {isLogin === 1 ? (
                    <>
                      <li>
                        <a href="/mypage/modify">
                          <i className="xi-user-o"></i>
                          <span>마이페이지</span>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/view">
                          <div className="cart_bell_container">
                            <i className="xi-cart-o"></i>
                            {cartCount > 999 ? (
                              <span>999+</span>
                            ) : cartCount === 0 ? (
                              ""
                            ) : (
                              <span>{cartCount}</span>
                            )}
                          </div>
                          <span>장바구니</span>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/quote_cart">
                          <div className="rfq_bell_container">
                            <i className="xi-basket"></i>
                            {rfqCount > 999 ? (
                              +(<span>999+</span>)
                            ) : rfqCount === 0 ? (
                              ""
                            ) : (
                              <span>{rfqCount}</span>
                            )}
                          </div>
                          <span>견적바구니</span>
                        </a>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <a href="/auth/login">
                          <i className="xi-log-in"></i>
                          <span>로그인</span>
                        </a>
                      </li>
                      <li>
                        <a href="/board/register">
                          <i className="xi-user"></i>
                          <span>회원가입</span>
                        </a>
                      </li>
                    </>
                  )}

                  <li
                    style={{
                      marginRight: "10px",
                      opacity: isCheckout ? 0.5 : 1,
                      pointerEvents: isCheckout ? "none" : "auto",
                      cursor: isCheckout ? "not-allowed" : "pointer",
                    }}
                  >
                    <button
                      className="header_transfer_lang"
                      onClick={!isCheckout ? _openModal : undefined}
                      disabled={isCheckout}
                    >
                      <i className="xi-globus"></i>
                      <span>{korean === "Korean" ? "KO" : "EN"}</span>
                      {language === "open" && (
                        <div>
                          <div className="transKo_Ko">
                            <div>
                              <span>{korean === "Korean" ? "KO" : "EN"}</span>
                              <span>ㅣ</span>
                              <span>
                                {korean === "Korean" ? "한국어" : "English"}
                              </span>
                              <i className="xi-check-thin"></i>
                            </div>
                          </div>
                          <div className="transKo_En" onClick={_goToKorean}>
                            <div onClick={transferPage}>
                              <span>{korean === "Korean" ? "EN" : "KO"}</span>
                              <span>ㅣ</span>
                              <span>
                                {korean === "Korean" ? "English" : "한국어"}
                              </span>
                              <i className="xi-check-thin"></i>
                            </div>
                          </div>
                        </div>
                      )}
                    </button>
                  </li>

                  {isLogin === 1 ? (
                    <li>
                      <button onClick={() => _handleLogout()}>
                        <i className="xi-log-out"></i>
                        <span>로그아웃</span>
                      </button>
                    </li>
                  ) : (
                    ""
                  )}

                  <li
                    className="m_lang"
                    style={{
                      opacity: isCheckout ? 0.5 : 1,
                      pointerEvents: isCheckout ? "none" : "auto",
                      cursor: isCheckout ? "not-allowed" : "pointer",
                    }}
                  >
                    <button
                      className="header_transfer_lang"
                      onClick={!isCheckout ? _openModal : undefined}
                      disabled={isCheckout}
                    >
                      <i className="xi-globus"></i>
                      <span>{korean === "Korean" ? "KO" : "EN"}</span>

                      {language === "open" && (
                        <div>
                          <div className="transKo_Ko">
                            <div>
                              <span>{korean === "Korean" ? "KO" : "EN"}</span>
                              <span>ㅣ</span>
                              <span>
                                {korean === "Korean" ? "한국어" : "English"}
                              </span>
                              <i className="xi-check-thin"></i>
                            </div>
                          </div>

                          <div className="transKo_En" onClick={_goToKorean}>
                            <div onClick={transferPage}>
                              <span>{korean === "Korean" ? "EN" : "KO"}</span>
                              <span>ㅣ</span>
                              <span>
                                {korean === "Korean" ? "English" : "한국어"}
                              </span>
                              <i className="xi-check-thin"></i>
                            </div>
                          </div>
                        </div>
                      )}
                    </button>
                  </li>
                </ul>
              </>
            </div>
          </div>
        </div>

        <nav id="nav" className={isNavOpen ? "open" : ""}>
          <div className="nav_base">
            <div className="nav_close" onClick={toggleNav}>
              <i className="xi-close-thin"></i>
            </div>

            <>
              <div className="nav_welcome">
                {isLogin === 1 ? (
                  <>
                    <span>환영합니다!</span>
                    <b>{companyName}</b>
                    <strong>{userName} 님</strong>
                  </>
                ) : (
                  <span>환영합니다!</span>
                )}
              </div>
              <div className="header_member header_member_m">
                <ul>
                  {isLogin === 1 ? (
                    <>
                      <li>
                        <button onClick={() => _handleLogout()}>
                          <i className="xi-log-out"></i>
                          <b>로그아웃</b>
                        </button>
                      </li>
                      <li>
                        <a href="/mypage/modify">
                          <i className="xi-user-o"></i>
                          <b>마이페이지</b>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/view">
                          <i className="xi-cart-add"></i>
                          <b>장바구니</b>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/quote_cart">
                          <i className="xi-basket"></i>
                          <b>견적바구니</b>
                        </a>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <a href="/auth/login">
                          <i className="xi-log-in"></i>
                          <b>로그인</b>
                        </a>
                      </li>
                      <li>
                        <a href="/board/register">
                          <i className="xi-user"></i>
                          <b>회원가입</b>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/view">
                          <i className="xi-cart-add"></i>
                          <b>장바구니</b>
                        </a>
                      </li>
                      <li>
                        <a href="/cart/quote_cart">
                          <i className="xi-basket"></i>
                          <b>견적바구니</b>
                        </a>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <ul className="navbar_menu">
                <>
                  <li>
                    <div>
                      <a href="/dashboard">대시보드</a>
                    </div>
                  </li>
                  <li key={1}>
                    <div
                      onClick={() => handleMenuClick(1)}
                      className={openMenu === 1 ? "selected-menu" : ""}
                    >
                      구매관리
                      {openMenu === 1 ? (
                        <i className="xi-angle-up-min"></i>
                      ) : (
                        <i className="xi-angle-down-min"></i>
                      )}
                    </div>
                    {openMenu === 1 && (
                      <ul className={`submenu ${openMenu === 1 ? "open" : ""}`}>
                        <li key={2}>
                          <div
                            onClick={() => handleSubMenuClick(2)}
                            className={
                              openSubMenu === 2 ? "selected-submenu" : ""
                            }
                          >
                            견적관리
                            {openSubMenu === 2 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 2 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/purchase/create">견적생성하기</a>
                              </li>
                              <li>
                                <a href="/purchase/lists">나의 RFQ</a>
                              </li>
                            </ul>
                          )}
                        </li>
                        <li key={3}>
                          <div
                            onClick={() => handleSubMenuClick(3)}
                            className={
                              openSubMenu === 3 ? "selected-submenu" : ""
                            }
                          >
                            매입관리
                            {openSubMenu === 3 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 3 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/purchase/order_lists">주문내역</a>
                              </li>
                              <li>
                                <a href="/purchase/purchase">매입현황</a>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    )}
                  </li>
                  <li key={0}>
                    <div
                      onClick={() => {
                        if (role === "buyer") {
                          handleAlert();
                        } else {
                          handleMenuClick(0);
                        }
                      }}
                      className={openMenu === 0 ? "selected-menu" : ""}
                    >
                      판매관리
                      {openMenu === 0 ? (
                        <i className="xi-angle-up-min"></i>
                      ) : (
                        <i className="xi-angle-down-min"></i>
                      )}
                    </div>
                    {openMenu === 0 && role !== "buyer" && (
                      <ul className={`submenu ${openMenu === 0 ? "open" : ""}`}>
                        <li key={0}>
                          <div
                            onClick={() => handleSubMenuClick(0)}
                            className={
                              openSubMenu === 0 ? "selected-submenu" : ""
                            }
                          >
                            견적관리
                            {openSubMenu === 0 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 0 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/quotation/quotation_reply_list">
                                  견적회신하기
                                </a>
                              </li>
                              <li>
                                <a href="/quotation/quotation_conditions">
                                  견적상황판
                                </a>
                              </li>
                            </ul>
                          )}
                        </li>
                        <li key={1}>
                          <div
                            onClick={() => handleSubMenuClick(1)}
                            className={
                              openSubMenu === 1 ? "selected-submenu" : ""
                            }
                          >
                            매출관리
                            {openSubMenu === 1 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 1 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/order/order_admin">주문관리</a>
                              </li>
                              <li>
                                <a href="/order/release_admin">출고관리</a>
                              </li>
                              <li>
                                <a href="/order/purchase_admin">매출현황</a>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    )}
                  </li>
                  <li key={2}>
                    <div
                      onClick={() => {
                        if (role === "buyer") {
                          handleAlert();
                        } else {
                          handleMenuClick(2);
                        }
                      }}
                      className={openMenu === 2 ? "selected-menu" : ""}
                    >
                      재고관리
                      {openMenu === 2 ? (
                        <i className="xi-angle-up-min"></i>
                      ) : (
                        <i className="xi-angle-down-min"></i>
                      )}
                    </div>
                    {openMenu === 2 && role !== "buyer" && (
                      <ul className={`submenu ${openMenu === 2 ? "open" : ""}`}>
                        <li key={4}>
                          <div
                            onClick={() => handleSubMenuClick(4)}
                            className={
                              openSubMenu === 4 ? "selected-submenu" : ""
                            }
                          >
                            재고관리
                            {openSubMenu === 4 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 4 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/inventory/make">등록</a>
                              </li>
                              <li>
                                <a href="/inventory/goods">재고관리</a>
                              </li>
                            </ul>
                          )}
                        </li>
                      </ul>
                    )}
                  </li>
                  <li key={3}>
                    <a
                      href="/marketplace/market"
                      className={openMenu === 3 ? "selected-menu" : ""}
                    >
                      마켓플레이스
                    </a>
                  </li>
                </>
              </ul>
            </>
          </div>
          <div className="nav_bg" onClick={toggleNav}></div>
        </nav>
      </Box>
    </>
  );
}
