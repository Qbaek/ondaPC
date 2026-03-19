/* eslint-disable @next/next/no-html-link-for-pages */
import { Box } from "@chakra-ui/react";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useNotification } from "../provider/notificationContext";
import nookies from "nookies";

import {
  getTranslation,
  detectLanguage,
} from "../components/common/translations";
import { GetCookie } from "../provider/common";
import { authLogoutEn, decodeToken, changeRead } from "../provider/auth";
import Swal from "sweetalert2";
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
    return name.length > 8 ? name.slice(0, 8) + "..." : name;
  }
}

export default function Header() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false);
  const [userName, setUserName] = useState(userData.username);
  const [companyName, setCompanyName] = useState(userData.companyname);
  const [language, setLanguage] = useState("close");
  const [korean, setKorean] = useState("English");
  const [role, setRole] = useState("");
  const lang = detectLanguage(router);

  const [isNavOpen, setIsNavOpen] = useState(false); // 네비게이션 상태
  const [openMenu, setOpenMenu] = useState(null);
  const [openSubMenu, setOpenSubMenu] = useState(null);
  const [bell, setBell] = useState(false);
  const [msg, setMsg] = useState([]);
  // const [unreadMsg, setUnreadMsg] = useState("");
  const {
    notiCount,
    cartCount,
    rfqCount,
    fetchNotiCount,
    fetchCartCount,
    fetchRfqCount,
  } = useNotification(); // ✅ 전역 알림 상태 사용

  const [today, setToday] = useState("");
  const [yesterday, setYesterday] = useState("");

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
  const middlePathName = pathname.split("/")[2];

  const transferPage = async () => {
    if (pathname === "/en/dashboard") {
      window.location.href = "/dashboard";
    } else if (pathname === "/en/quotation/quotation_reply_list_en") {
      window.location.href = "/quotation/quotation_reply_list";
    } else if (pathname === "/en/board/contact") {
      window.location.href = "/board/contact";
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
    } else if (pathname === "/en/auth/req_password") {
      window.location.href = "/auth/req_password";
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
    } else if (pathname === "/en/board/register_complete") {
      window.location.href = "/board/register_complete";
    } else if (pathname === "/en/cart/done") {
      window.location.href = `/cart/done${window.location.search}${window.location.hash}`;
    } else if (pathname === "/en/cart/quote_done") {
      window.location.href = `/cart/quote_done${window.location.search}${window.location.hash}`;
    } else if (pathname === "/en/auth/reset_password") {
      window.location.href = `/auth/reset_password${window.location.search}${window.location.hash}`;
    } else if (pathname === "/en/marketplace/market") {
      window.location.href = `/marketplace/market`;
    } else if (pathname === "/en/mypage/message") {
      window.location.href = `/mypage/message`;
    } else if (pathname === "/en/mypage/address") {
      window.location.href = `/mypage/address`;
    } else if (pathname === "/en/marketplace/[code]") {
      const newUrl = asPath.replace(/^\/en/, "");
      window.location.href = newUrl;
    } else {
      window.location.href = "/ko";
    }
  };

  // 로그아웃 기능
  const _handleLogout = async () => {
    await authLogoutEn();
  };

  const handleAlert = () => {
    Swal.fire({
      title: "Approval Required",
      html: "This feature is available after supplier verification.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Start Verification",
      cancelButtonText: "Close",
    }).then((result) => {
      if (result.isConfirmed) {
        // 승인 요청 페이지로 이동 (영어 버전)
        window.location.href = "/en/mypage/company";
      }
    });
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
      "/api/noti?page=1&offset=3&keyword=&notiStatus=unread&type=&country=en";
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

    // setUnreadMsg(msgRes.data.data_cnt);

    setMsg(msgRes.data.data);
  };

  const _openModal = async () => {
    if (language === "close") {
      setLanguage("open");
    } else if (language === "open") {
      setLanguage("close");
    }
  };

  const _goToKorean = async () => {
    // setKorean("Korean");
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
              <a href="/en/dashboard">
                <img
                  src="../../images/onda_buy_logo_1.png"
                  width="200px"
                  height="auto"
                />
              </a>
            ) : ( */}
            <a href="/">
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
                    <Link href="/en/dashboard">Dashboard</Link>
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={middlePathName === "purchase" ? "bold" : null}
                  >
                    <Link href="/en/purchase/create">Purchase</Link>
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
                        Sales
                      </a>
                    ) : (
                      <Link href="/en/quotation/quotation_reply_list_en">
                        Sales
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
                        Inventory
                      </a>
                    ) : (
                      <Link href="/en/inventory/make">Inventory</Link>
                    )}
                  </Box>
                </li>
                <li>
                  <Box
                    fontWeight={
                      middlePathName === "marketplace" ? "bold" : null
                    }
                  >
                    <Link href="/en/marketplace/market">Marketplace</Link>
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
                            ) : notiCount === 0 ? (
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
                                        <div
                                          onClick={() =>
                                            changeRead(
                                              e.link_url,
                                              e.noti_id,
                                              router
                                            )
                                          }
                                        >
                                          <strong>{e.section}</strong>
                                          <span>{e.content}</span>
                                          <>
                                            {e.reg_date.substr(0, 10) ===
                                            today ? (
                                              <b>Today</b>
                                            ) : e.reg_date.substr(0, 10) ===
                                              yesterday ? (
                                              <b>Yesterday</b>
                                            ) : (
                                              <b>{e.reg_date.substr(0, 10)}</b>
                                            )}
                                          </>
                                        </div>
                                      </li>
                                    ))}
                                  </ul>
                                  <a
                                    className="msg_cont_go_to"
                                    href="/en/mypage/message"
                                  >
                                    View All
                                  </a>
                                </div>
                              ) : (
                                <div className="no_msg_container">
                                  <div className="title">
                                    <h1>Notifications</h1>
                                    <span onClick={openBell}>x</span>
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
                                    href="/en/mypage/message"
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
                <ul className="header_member_menu ">
                  {isLogin === 1 ? (
                    <>
                      <li>
                        <a href="/en/mypage/modify">
                          <i className="xi-user-o"></i>
                          <span>MyPage</span>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/view">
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
                          <span>Cart</span>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/quote_cart">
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
                          <span>RFQ Cart</span>
                        </a>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <a href="/en/auth/login">
                          <i className="xi-log-in"></i>
                          <span>Sign In</span>
                        </a>
                      </li>
                      <li>
                        <a href="/en/board/register">
                          <i className="xi-user"></i>
                          <span>Sign Up</span>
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
                      <span>{korean === "English" ? "EN" : "KO"}</span>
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
                            <div
                              onClick={!isCheckout ? transferPage : undefined}
                            >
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
                        <span>Sign Out</span>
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
                      <span>{korean === "Korean" ? "EN" : "KO"}</span>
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
                            <div
                              onClick={!isCheckout ? transferPage : undefined}
                            >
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
                    <span>Welcome!</span>
                    <b>{companyName}</b>
                    <strong>{userName}</strong>
                  </>
                ) : (
                  <span>Welcome!</span>
                )}
              </div>
              <div className="header_member header_member_m">
                <ul>
                  {isLogin === 1 ? (
                    <>
                      <li>
                        <button onClick={() => _handleLogout()}>
                          <i className="xi-log-out"></i>
                          <b>Sign Out</b>
                        </button>
                      </li>
                      <li>
                        <a href="/en/mypage/modify">
                          <i className="xi-user-o"></i>
                          <b>Mypage</b>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/view">
                          <i className="xi-cart-add"></i>
                          <b>Cart</b>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/quote_cart">
                          <i className="xi-basket"></i>
                          <b>Quote Cart</b>
                        </a>
                      </li>
                    </>
                  ) : (
                    <>
                      <li>
                        <a href="/en/auth/login">
                          <i className="xi-log-in"></i>
                          <b>Sign In</b>
                        </a>
                      </li>
                      <li>
                        <a href="/en/board/register">
                          <i className="xi-user"></i>
                          <b>Sign Up</b>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/view">
                          <i className="xi-cart-add"></i>
                          <b>Cart</b>
                        </a>
                      </li>
                      <li>
                        <a href="/en/cart/quote_cart">
                          <i className="xi-basket"></i>
                          <b>Quote Cart</b>
                        </a>
                      </li>
                    </>
                  )}
                </ul>
              </div>

              <ul className="navbar_menu">
                <>
                  <li>
                    <a href="/en/dashboard">Dashboard</a>
                  </li>
                  <li key={1}>
                    <div
                      onClick={() => handleMenuClick(1)}
                      className={openMenu === 1 ? "selected-menu" : ""}
                    >
                      Purchase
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
                            RFQ Mgmt{" "}
                            {openSubMenu === 2 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 2 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/en/purchase/create">Create RFQ</a>
                              </li>
                              <li>
                                <a href="/en/purchase/lists">My RFQ</a>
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
                            Purchase Mgmt
                            {openSubMenu === 3 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 3 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/en/purchase/order_lists">
                                  Confirm Order
                                </a>
                              </li>
                              <li>
                                <a href="/en/purchase/purchase">
                                  Purchase Status
                                </a>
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
                      Sales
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
                            Quote Mgmt
                            {openSubMenu === 0 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 0 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/en/quotation/quotation_reply_list_en">
                                  Submit Quote
                                </a>
                              </li>
                              <li>
                                <a href="/en/quotation/quotation_condition_en">
                                  Quote Status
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
                            Sales Mgmt
                            {openSubMenu === 1 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 1 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/en/order/order_admin_en">Order</a>
                              </li>
                              <li>
                                <a href="/en/order/release_admin_en">Release</a>
                              </li>
                              <li>
                                <a href="/en/order/purchase_admin_en">
                                  Sales Status
                                </a>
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
                      Inventory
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
                            Inventory Mgmt
                            {openSubMenu === 4 ? (
                              <i className="xi-angle-up-min"></i>
                            ) : (
                              <i className="xi-angle-down-min"></i>
                            )}
                          </div>
                          {openSubMenu === 4 && (
                            <ul className="submenu open">
                              <li>
                                <a href="/en/inventory/make">Register</a>
                              </li>
                              <li>
                                <a href="/en/inventory/goods">
                                  Inventory Status
                                </a>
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
                      Marketplace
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
