/* eslint-disable @next/next/no-html-link-for-pages */
import React from "react";
import { checkIEAccess } from "../provider/common";
import { GetCookie } from "../provider/common";

export default class Footer extends React.Component {
  state = {
    isLogin: false,
  };

  async componentDidMount() {
    checkIEAccess();
    await this.checkLogin();
  }
  checkLogin = async () => {
    const loginInfo = await GetCookie("isOndaPartsLogin");
    this.setState({ isLogin: !!loginInfo });
  };
  render() {
    // 로그인 여부에 따라 링크 변환
    const getLink = (href) => {
      return this.state.isLogin ? href : `/auth/login?before=${href}`;
    };

    return (
      <footer className="onda_intro_footer" id="idx_main_footer">
        <div className="onda_footer_container">
          <div className="onda_footer_lft">
            <div className="onda_footer_logo">
              <img
                src="../images/onda_buy_logo_2.png"
                alt="ondaparts logo"
                width="160px"
                height="auto"
              />
              <p>
                파츠고(주) 대표이사 : 이종철 <br /> 서울특별시 강남구
                테헤란로82길 15 (대치동 942-15) 디아이타워 5층 <br />
                사업자등록번호 : 557-81-00960
                <br />
                통신판매업 신고번호 : 2021-서울강남-06663호 <br />
                상표권 등록번호 : 제40-1705579호 <br /> 부가통신사업 신고번호 :
                제2-01-19-0130호
                <br />
                호스팅서비스 제공자 : 파츠고 주식회사 <br />
                <br />© 2025 All rights reserved
              </p>
            </div>
          </div>
          <div className="onda_footer_rt">
            <div>
              <div className="onda_footer_menu_li">
                <h3>구매관리</h3>
                <ul>
                  <li>견적관리</li>
                  <li>
                    <a href={getLink("/purchase/create")}>견적생성하기</a>
                  </li>
                  <li>
                    <a href={getLink("/purchase/lists")}>나의 RFQ</a>
                  </li>
                </ul>
                <ul>
                  <li>매입관리</li>
                  <li>
                    <a href={getLink("/purchase/order_lists")}>주문내역</a>
                  </li>
                  <li>
                    <a href={getLink("/purchase/purchase")}>매입현황</a>
                  </li>
                </ul>
              </div>

              <div className="onda_footer_menu_li">
                <h3>판매관리</h3>
                <ul>
                  <li>견적관리</li>
                  <li>
                    <a href={getLink("/quotation/quotation_reply_list")}>
                      견적회신하기
                    </a>
                  </li>
                  <li>
                    <a href={getLink("/quotation/quotation_conditions")}>
                      견적상황판
                    </a>
                  </li>
                </ul>
                <ul>
                  <li>매출관리</li>
                  <li>
                    <a href={getLink("/order/order_admin")}>주문관리</a>
                  </li>
                  <li>
                    <a href={getLink("/order/release_admin")}>출고관리</a>
                  </li>
                  <li>
                    <a href={getLink("/order/purchase_admin")}>매출현황</a>
                  </li>
                </ul>
              </div>

              <div className="onda_footer_menu_li">
                <h3>재고관리</h3>
                <ul>
                  <li>재고관리</li>
                  <li>
                    <a href={getLink("/inventory/make")}>재고등록</a>
                  </li>
                  <li>
                    <a href={getLink("/inventory/goods")}>재고현황</a>
                  </li>
                </ul>
                <ul></ul>
                <div className="onda_footer_market">
                  <a href={getLink("/marketplace/market")}>마켓플레이스</a>
                </div>
                <div className="onda_footer_terms">
                  <a href={getLink("/policy/service")}>이용약관</a>
                </div>
                <div className="onda_footer_privacy">
                  <a href={getLink("/policy/privacy")}>개인정보방침</a>
                </div>
                <div className="onda_footer_about" style={{ color: "#bab7cb" }}>
                  <a
                    href="https://partsgo.co.kr/intro"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    파츠고 소개
                  </a>
                </div>
              </div>
            </div>
            <div></div>
          </div>
        </div>
      </footer>
    );
  }
}
