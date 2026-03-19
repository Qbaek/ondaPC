/* eslint-disable @next/next/link-passhref */
import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import PurchaseNav from "../../../components/navi/purchase_nav_en";

import React, { useEffect, useState, useCallback } from "react";
import { Box, Text, Select, Input } from "@chakra-ui/react";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/router";
import { getReferrer } from "../../../provider/referrer";
import { GetCookie } from "../../../provider/common";
import Pagination from "react-js-pagination";
import Link from "next/link";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";
import { isGoingToIntro } from "../../../provider/auth";

// 전역변수
const axios = require("axios").default;

export default function OrderAdminDetail() {
  const router = useRouter();
  const lang = detectLanguage(router);
  const [isLogin, setIsLogin] = useState(0);
  const [loadingShow, setLoadingShow] = useState(true);
  const [orderData, setOrderData] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState("");
  const [type, setType] = useState("ordernumber");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    isGoingToIntro();
    checkLogin();
    showOrderList();
  }, [page]);

  // 로그인 체크
  const checkLogin = async () => {
    const loginInfo = await GetCookie("isLogin");
    setIsLogin(loginInfo);
  };

  // 견적내역 페이지
  // 견적목록 보여주기
  const showOrderList = async () => {
    try {
      let url =
        process.env.ONDA_API_URL +
        `/api/order/shoppingOrderListsOndaparts?offset=${perPage}&page=${page}`;

      if (type && keyword) {
        url += `&type=${type}&keyword=${keyword}`;
      }

      const res = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status == 200) {
        // URL 업데이트
        router.push(`/en/purchase/order_lists?page=${page}`, undefined, {
          shallow: true,
        });

        setPerPage(perPage);
        setPage(page);
        setOrderData(res.data.data);
        setTotal(res.data.data_length);
        setLoadingShow(false);
      }
      setLoadingShow(false);
    } catch (e) {
      setLoadingShow(false);
    }
  };

  // 견적내역 페이지 이동
  const handlePageChange = (page) => {
    setPage(page);
  };

  // select 박스 부풒번호 및 제조사 선택칸
  const onSelect = (e) => {
    setType(e.target.value);
  };
  const searchText = useCallback((e) => {
    setKeyword(e.target.value);
  });
  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  // 조회 버튼 누르면 변경 되도록 할 것
  const _handleSearch = async () => {
    // 조회 버튼을 누르게 되면 첫 페이지로 돌아가게 된다.
    setPage(1);
    await showOrderList();
  };

  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <PurchaseNav />
      </div>
      <div className="modify_wrap">
        <div className="purchase_menu_title">
          <h4 className="">Confirm Order</h4>
        </div>
        <div className="search_container lists_search_container">
          <Box className="search_container_box">
            <Select width="120px" onChange={onSelect} value={type}>
              <option value="ordernumber">
                {getTranslation(lang, "orderNumber")}
              </option>
              <option value="partnumber">
                {getTranslation(lang, "originalPartnumber")}
              </option>
            </Select>
            <Input
              placeholder={getTranslation(lang, "orderFilter")}
              onChange={searchText}
              value={keyword}
              onKeyPress={_handleEnter}
            />
            <button text="조회" onClick={_handleSearch}>
              {getTranslation(lang, "search")}
            </button>
          </Box>
        </div>
        <div className="rfq_section confirm_order_list">
          <div className="rfq_body">
            <table>
              <colgroup>
                <col width="10%" />
                <col width="10%" />
                <col width="20%" />
                <col width="15%" />
                <col width="10%" />
                <col width="13%" />
              </colgroup>
              <thead className="mypage_coupon_head">
                <tr>
                  <th>{getTranslation(lang, "no")}</th>
                  <th>{getTranslation(lang, "orderNumber")}</th>
                  <th>{getTranslation(lang, "orderMove")}</th>
                  <th>{getTranslation(lang, "orderTotal")}</th>
                  <th>{getTranslation(lang, "currency")}</th>
                  <th>{getTranslation(lang, "orderDate")}</th>
                  <th>Status</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="quote_list_body">
                {orderData.length > 0 ? (
                  orderData.map((e, i) => (
                    <tr key={e.es_id}>
                      <td>
                        <span>{i + 1}</span>
                      </td>
                      <td className="quote_list_name">
                        <Link
                          href={
                            lang === "en"
                              ? `/en/purchase/order_detail?es_id=${e.s_od_id}`
                              : `/purchase/order_detail?es_id=${e.s_od_id}`
                          }
                        >
                          <div>{e.s_od_id}</div>
                        </Link>
                      </td>
                      <td className="quote_list_name">
                        <Link
                          href={
                            lang === "en"
                              ? `/en/purchase/order_detail?es_id=${e.s_od_id}`
                              : `/purchase/order_detail?es_id=${e.s_od_id}`
                          }
                        >
                          {e.titleEng}
                        </Link>
                      </td>
                      <td>{Number(e.payment_amount).toLocaleString()}</td>
                      <td>{e.price_currency}</td>
                      <td>{e.inserted_at.split("T")[0]}</td>
                      <td>{e.partnumberStatusEn}</td>
                      <td className="rfq_enter_btn">
                        <Link
                          href={`/en/purchase/order_detail?es_id=${e.s_od_id}`}
                        >
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7}>{getTranslation(lang, "orderListZero")}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="rfq_body_m">
              {orderData.length > 0 ? (
                orderData.map((e) => (
                  <div key={e.es_id} className="rfq_body_li">
                    <div>
                      <div className="rfq_li_tp">
                        <div className="rfq_li_number">
                          <p>{getTranslation(lang, "orderNumber")}</p>
                          <Link
                            href={`/en/purchase/order_detail?es_id=${e.s_od_id}`}
                          >
                            <div>{e.s_od_id}</div>
                          </Link>
                        </div>
                        <div className="rfq_li_od">
                          {" "}
                          <Link
                            href={`/en/purchase/order_detail?es_id=${e.s_od_id}`}
                          >
                            {e.title}
                          </Link>
                        </div>
                      </div>
                      <div className="rfq_li_btm">
                        <div className="rfq_li_total">
                          <p>{getTranslation(lang, "orderTotal")}</p>
                          <div>{Number(e.payment_amount).toLocaleString()}</div>
                        </div>

                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "currency")}</p>
                          <div> {e.price_currency}</div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "orderDate")}</p>
                          <div>
                            {" "}
                            {e.inserted_at
                              .replace(/\./g, "")
                              .replace(/T/, " ")
                              .replace(/000Z$/, "")}
                          </div>
                        </div>
                        <td>{e.partnumberStatusEn}</td>
                        <div className="rfq_li_confirm">
                          <div></div>
                          <a
                            href={`/en/purchase/order_detail?es_id=${e.s_od_id}`}
                          >
                            Details
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div>
                  <div className="rfq_empty">
                    {getTranslation(lang, "orderListZero")}
                  </div>
                </div>
              )}
            </div>
            <Box className="menu_pagination">
              <Pagination
                activePage={page}
                itemsCountPerPage={perPage}
                totalItemsCount={total}
                pageRangeDisplayed={5}
                prevPageText={"‹"}
                nextPageText={"›"}
                onChange={handlePageChange}
              />
            </Box>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
