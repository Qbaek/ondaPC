/* eslint-disable @next/next/no-html-link-for-pages */
import React from "react";
import { checkIEAccess, GetCookie } from "../provider/common";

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
      return this.state.isLogin ? href : `/en/auth/login?before=${href}`;
    };

    return (
      <footer className="onda_intro_footer" id="idx_main_footer">
        <div className="onda_footer_container">
          <div className="onda_footer_lft">
            <div className="onda_footer_logo">
              <img
                src="../../images/onda_buy_logo_2.png"
                alt="ondaparts logo"
                width="160px"
                height="auto"
              />
              <p>
                5F, DI Tower Buliding, <br /> 15, Teheran-ro 82-gil, <br />{" "}
                Gangnam-gu, Seoul, Republic of Korea <br />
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
                    <a href={getLink("/en/purchase/create")}>Create RFQ</a>
                  </li>
                  <li>
                    <a href={getLink("/en/purchase/lists")}>My RFQ</a>
                  </li>
                </ul>
                <ul>
                  <li>Purchase Mgmt</li>
                  <li>
                    <a href={getLink("/en/purchase/order_lists")}>
                      Confirm Order
                    </a>
                  </li>
                  <li>
                    <a href={getLink("/en/purchase/purchase")}>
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
                    <a href={getLink("/en/quotation/quotation_reply_list_en")}>
                      Submit Quote
                    </a>
                  </li>
                  <li>
                    <a href={getLink("/en/quotation/quotation_condition_en")}>
                      Quote Status
                    </a>
                  </li>
                </ul>
                <ul>
                  <li>Sales Mgmt</li>
                  <li>
                    <a href={getLink("/en/order/order_admin_en")}>Order</a>
                  </li>
                  <li>
                    <a href={getLink("/en/order/release_admin_en")}>Release</a>
                  </li>
                  <li>
                    <a href={getLink("/en/order/purchase_admin_en")}>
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
                    <a href={getLink("/en/inventory/make")}>Register</a>
                  </li>
                  <li>
                    <a href={getLink("/en/inventory/goods")}>
                      Inventory Status
                    </a>
                  </li>
                </ul>
                <ul></ul>
                <div className="onda_footer_market">
                  <a href={getLink("/en/marketplace/market")}>Marketplace</a>
                </div>
                <div className="onda_footer_terms">
                  <a href={getLink("/en/policy/service")}>Terms</a>
                </div>
                <div className="onda_footer_privacy">
                  <a href={getLink("/en/policy/privacy")}>Privacy</a>
                </div>
                <div className="onda_footer_about" style={{ color: "#bab7cb" }}>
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
            <div></div>
          </div>
        </div>
      </footer>
    );
  }
}
