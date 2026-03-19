import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import RFQNav from "../../../components/navi/rfq_nav_en";

import React, { useEffect, useState, useCallback } from "react";
import {
  Box,
  Text,
  Select,
  Input,
  Radio,
  RadioGroup,
  Stack,
} from "@chakra-ui/react";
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
  const [referrer, setReferrer] = useState("");
  const [type, setType] = useState("p_es_id");
  const [keyword, setKeyword] = useState("");

  const [loadingShow, setLoadingShow] = useState(true);
  const [estimateData, setEstimateData] = useState([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState("");
  const [selectedItems, setSelectedItems] = useState([]); // 체크박스 선택
  const [isAllSelected, setIsAllSelected] = useState(false); // 전체 체크박스 선택
  const [quoteName, setQuoteName] = useState([]);
  const [value, setValue] = useState("p_es_id");
  const [text, setText] = useState("");
  const [quotationStatus, setQuotationStatus] = useState("all");

  useEffect(() => {
    isGoingToIntro();
    checkLogin();
    setReferrer(getReferrer());
    showEstimate();
  }, [page, quotationStatus]);

  // 로그인 체크
  const checkLogin = async () => {
    const loginInfo = await GetCookie("isLogin");
    setIsLogin(loginInfo);
  };

  // 견적내역 페이지
  // 견적목록 보여주기
  const showEstimate = async () => {
    try {
      const url =
        process.env.ONDA_API_URL +
        `/api/quotation/ondaparts?offset=${perPage}&page=${page}&type=${type}&keyword=${keyword}&quotationStatus=${quotationStatus}`;
      const res = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status == 200) {
        // URL 업데이트
        router.push(
          `/en/purchase/lists?type=${type}&keyword=${keyword}&page=${page}&quotationStatus=${quotationStatus}`,
          undefined,
          { shallow: true }
        );

        setPerPage(perPage);
        setPage(page);
        setEstimateData(res.data.data);
        setTotal(res.data.data_length);
        setLoadingShow(false);
        setIsAllSelected(false);
        setSelectedItems([]);
        setQuoteName([]);
      }
      setLoadingShow(false);
    } catch (e) {
      setLoadingShow(false);
    }
  };

  // 견적내역 페이지 이동
  const handlePageChange = (page) => {
    setSelectedItems([]);
    setIsAllSelected(false);
    setPage(page);
  };

  // select 박스 부품번호 및 제조사 선택칸
  const onSelect = (e) => {
    setType(e.target.value);
  };

  const searchText = useCallback((e) => {
    setKeyword(e.target.value);
  }, []);

  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  // 조회 버튼 누르면 변경 되도록 할 것
  const _handleSearch = async () => {
    // 조회 버튼을 누르게 되면 첫 페이지로 돌아가게 된다.
    setPage(1);
    await showEstimate();
  };

  // 상태 필터 처리 함수
  const handleStatusChange = (status) => {
    setQuotationStatus(status);
    setPage(1);
  };

  // 현재 상태에 따른 상태명 텍스트 가져오기
  const getStatusDisplayText = () => {
    if (quotationStatus === "incomplete") {
      return getTranslation(lang, "waitRfq");
    } else if (quotationStatus === "complete") {
      return getTranslation(lang, "completeRfq");
    } else {
      return getTranslation(lang, "all");
    }
  };

  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <RFQNav />
      </div>
      <div className="modify_wrap rfq_wrap">
        <div className="purchase_menu_title">
          <h4 className="">My RFQ</h4>
        </div>
        <div className="search_wrap market_search_wrap">
          <div className="search_container">
            <Box className="search_container_box rft_search_container">
              <Select width="120px" onChange={onSelect} value={type}>
                <option value="p_es_id">
                  {getTranslation(lang, "numberRfq")}
                </option>
                <option value="p_es_name">
                  {getTranslation(lang, "nameRfq")}
                </option>
                <option value="partnumber">
                  {getTranslation(lang, "partnumber")}
                </option>
              </Select>
              <input
                placeholder={getTranslation(lang, "placeholderRfq")}
                onChange={searchText}
                value={keyword}
                onKeyPress={_handleEnter}
              />
              <button
                text={getTranslation(lang, "search")}
                onClick={_handleSearch}
              >
                {getTranslation(lang, "search")}{" "}
              </button>
            </Box>
          </div>

          <div className="radio_container">
            <RadioGroup
              defaultValue="all"
              onChange={handleStatusChange}
              value={quotationStatus}
            >
              <Radio value="all">{getTranslation(lang, "all")}</Radio>
              <Radio value="incomplete">
                {getTranslation(lang, "waitRfq")}
              </Radio>
              <Radio value="complete">
                {getTranslation(lang, "completeRfq")}
              </Radio>
            </RadioGroup>
          </div>
        </div>
        <div className="rfq_section">
          <div className="rfq_cnt_number">
            {/* {getStatusDisplayText()} count: {total}  */}
            {getStatusDisplayText()} Count :<span>{total}</span>
          </div>
          <div className="rfq_body">
            <table>
              <colgroup>
                <col width="9%" />
                <col width="20%" />
                <col width="20%" />
                <col width="10%" />
                <col width="15%" />
                <col width="15%" />
              </colgroup>
              <thead className="mypage_coupon_head">
                <tr>
                  <th>{getTranslation(lang, "no")}</th>
                  <th>{getTranslation(lang, "numberRfq")}</th>
                  <th>{getTranslation(lang, "nameRfq")}</th>
                  <th>{getTranslation(lang, "requestParts")}</th>
                  <th>{getTranslation(lang, "status")}</th>
                  <th>{getTranslation(lang, "dateRfq")}</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="quote_list_body">
                {estimateData.length > 0 ? (
                  estimateData.map((e, i) => (
                    <tr key={e.es_id}>
                      <td>
                        <span>{i + 1}</span>
                      </td>
                      <td className="quote_list_name">
                        <Link href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
                          {e.p_es_id}
                        </Link>
                      </td>
                      <td className="quote_list_name">
                        <Link href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
                          {e.p_es_name}
                        </Link>
                      </td>
                      <td> {e.CNT || 0}</td>
                      <td>
                        {e.qr_status !== "replytomasterpanda" ? (
                          <span className="rfq_rpy_color">
                            {getTranslation(lang, "waitRfq")}
                          </span>
                        ) : (
                          <span>{getTranslation(lang, "completeRfq")}</span>
                        )}
                      </td>
                      <td>
                        <span>{e.reg_date.substr(0, 10)}</span>
                      </td>
                      <td className="rfq_enter_btn">
                        <Link href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
                          Details
                        </Link>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8}>{getTranslation(lang, "noDataRfq")}</td>
                  </tr>
                )}
              </tbody>
            </table>
            <div className="rfq_body_m">
              {estimateData.length > 0 ? (
                estimateData.map((e, i) => (
                  <div key={e.es_id} className="rfq_body_li">
                    <div>
                      <div className="rfq_li_tp">
                        <div className="rfq_li_number">
                          <p>{getTranslation(lang, "numberRfq")}</p>
                          <Link href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
                            <div> {e.p_es_id}</div>
                          </Link>
                        </div>
                        <div className="rfq_li_od">
                          <Link href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
                            {e.p_es_name}
                          </Link>
                        </div>
                      </div>
                      <div className="rfq_li_btm">
                        <div className="rfq_li_total">
                          <p>{getTranslation(lang, "status")}</p>
                          <div className="status">
                            {e.qr_status !== "replytomasterpanda" ? (
                              <span>{getTranslation(lang, "waitRfq")}</span>
                            ) : (
                              <span>{getTranslation(lang, "completeRfq")}</span>
                            )}
                          </div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "requestParts")}</p>
                          <div>{e.CNT || 0}</div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "dateRfq")}</p>
                          <div>{e.reg_date.substr(0, 10)}</div>
                        </div>
                        <div className="rfq_li_confirm_require">
                          <div></div>
                          <a href={`/en/purchase/detail?es_id=${e.p_es_id}`}>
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
      <style jsx>{`
        .quotation_status {
          margin-top: 10px;
          margin-left: 10px;
        }
        .quotation_status_item {
          margin-right: 8px;
          cursor: pointer;
        }
        .quotation_status_item.active {
          font-weight: bold;
          color: #3182ce;
        }
        .count-display {
          margin-top: 10px;
          font-size: 14px;
          color: #4a5568;
        }
      `}</style>
    </BaseLayout>
  );
}
