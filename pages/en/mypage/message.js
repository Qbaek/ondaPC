import { Box, Select, Radio, RadioGroup } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useRef } from "react";
import BaseLayout from "../../../components//base_layout_global";
import { GetCookie } from "../../../provider/common";
import Link from "next/link";
import Pagination from "react-js-pagination";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";
import { useRouter } from "next/router";
import { changeRead } from "../../../provider/auth";
import { fetchServerSideSwitchData } from "../../../lib/getServerSideSwitchData";

const axios = require("axios").default;

export default function MessageEn({ serverSideSwitchData }) {
  const [switchData, setSwitchData] = useState(serverSideSwitchData);
  const router = useRouter();
  const lang = detectLanguage(router);
  const [type, setType] = useState("title");
  const [keyword, setKeyword] = useState("");
  const [read, setRead] = useState("all");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState("start");
  const [msgData, setMsgData] = useState([]);

  const getMsgData = async () => {
    let msgUrl =
      process.env.ONDA_API_URL +
      `/api/noti?page=${page}&offset=${perPage}&keyword=${keyword}&notiStatus=${read}&type=${type}&country=en`;
    const msgRes = await axios.get(msgUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    setMsgData(msgRes.data.data);
    setPerPage(perPage);
    setPage(page);
    setTotal(msgRes.data.data_cnt);
  };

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
    await getMsgData();
  };

  const handleRead = (status) => {
    setRead(status);
    setPage(1);
  };

  const handlePageChange = (page) => {
    setPage(page);
  };
  const showMsgCnt = () => {
    if (read === "unread") {
      return getTranslation(lang, "Unread");
    } else if (read === "read") {
      return getTranslation(lang, "Read");
    } else {
      return getTranslation(lang, "all");
    }
  };

  useEffect(() => {
    getMsgData();
    showMsgCnt();
  }, [page, read]);

  return (
    <BaseLayout>
      <div className="modify_wrap mypage_container">
        <div className="mypage_reponse">
          <div>
            <div>
              <div className="modify_switch">
                <div>
                  <div className="modify_switch_lft">
                    <div>
                      <i className="xi-user-o"></i>
                    </div>
                    <p>
                      <strong>{switchData.name}</strong>
                      <span>
                        <i className="xi-maker"></i>
                        {switchData.country_name}
                      </span>
                    </p>
                  </div>
                  <div className="modify_switch_rt">
                    {switchData.role === "seller" ? (
                      <p>
                        <strong>Supplier</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : switchData.role === "buyer" ? (
                      <p className="modify_switch_buyer">
                        <strong>Buyer</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <p>Company Verification Status :</p>
                  {switchData.role === "seller" ? (
                    <span>Verified</span>
                  ) : switchData.role === "buyer" ? (
                    <span>Unverified</span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="mypage_title">
                <ul>
                  <li>
                    <Link href="/en/mypage/modify">
                      {getTranslation(lang, "MypageInformation")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/en/mypage/company">
                      {getTranslation(lang, "MypageCompanyInformation")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/en/mypage/address">
                      {getTranslation(lang, "addressBook")}
                    </Link>{" "}
                  </li>
                  <li className="on">
                    <div> {getTranslation(lang, "Notifications")}</div>
                  </li>
                </ul>
              </div>
            </div>
            <div
              className="modify_wrap rfq_wrap"
              style={{
                paddingTop: "0",
              }}
            >
              <div className="search_wrap market_search_wrap">
                <div className="search_container">
                  <Box className="search_container_box rft_search_container">
                    <Select width="120px" onChange={onSelect} value={type}>
                      <option value="title">
                        {getTranslation(lang, "Content")}
                      </option>
                      <option value="section">
                        {getTranslation(lang, "Section")}
                      </option>
                    </Select>
                    <input
                      placeholder={getTranslation(lang, "placeholderMsg")}
                      onChange={searchText}
                      value={keyword}
                      onKeyPress={_handleEnter}
                    />
                    <button onClick={_handleSearch}>
                      {getTranslation(lang, "search")}{" "}
                    </button>
                  </Box>
                </div>

                <div className="radio_container">
                  <RadioGroup
                    defaultValue="all"
                    onChange={handleRead}
                    value={read}
                  >
                    <Radio value="all">{getTranslation(lang, "all")}</Radio>
                    <Radio value="read">{getTranslation(lang, "Read")}</Radio>
                    <Radio value="unread">
                      {getTranslation(lang, "Unread")}
                    </Radio>
                  </RadioGroup>
                </div>
              </div>
              <div className="rfq_section">
                <div className="rfq_cnt_number">
                  {showMsgCnt()} Count :<span>{total}</span>
                </div>{" "}
                <div className="rfq_body">
                  <table>
                    <colgroup>
                      <col width="10%" />
                      <col width="15%" />
                      <col width="35%" />
                      <col width="10%" />
                      <col width="15%" />
                      <col width="15%" />
                    </colgroup>
                    <thead className="mypage_coupon_head">
                      <tr>
                        <th>{getTranslation(lang, "no")}</th>
                        <th> {getTranslation(lang, "Section")}</th>
                        <th> {getTranslation(lang, "Content")}</th>
                        <th>{getTranslation(lang, "status")}</th>
                        <th>{getTranslation(lang, "dateRfq")}</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody className="quote_list_body">
                      {total > 0 ? (
                        msgData.map((e, i) => (
                          <tr key={i}>
                            <td>
                              <span>{i + 1}</span>
                            </td>
                            <td className="quote_list_name">{e.section}</td>
                            <td
                              className="quote_list_name"
                              style={{
                                textAlign: "left",
                                paddingLeft: "20px",
                              }}
                            >
                              {e.content}
                            </td>

                            <td>
                              {e.noti_status === "read" ? (
                                e.noti_status
                              ) : (
                                <b>{e.noti_status}</b>
                              )}
                            </td>
                            <td>
                              <span>{e.reg_date.substr(0, 10)}</span>
                            </td>
                            <td className="rfq_enter_btn">
                              <div
                                onClick={() =>
                                  changeRead(e.link_url, e.noti_id, router)
                                }
                              >
                                Details
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : total === "start" ? (
                        ""
                      ) : (
                        <tr>
                          <td colSpan={8}>
                            {getTranslation(lang, "noMessage")}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                  <div className="rfq_body_m">
                    {msgData.length > 0 ? (
                      msgData.map((e, i) => (
                        <div key={e.es_id} className="rfq_body_li">
                          <div>
                            <div className="rfq_li_tp">
                              <div className="rfq_li_number">
                                <p>No.</p>

                                <div> {i + 1}</div>
                              </div>
                              <div className="rfq_li_od">{e.p_es_name}</div>
                            </div>
                            <div className="rfq_li_btm">
                              <div className="rfq_li_total">{e.content}</div>
                              <div className="rfq_li_date">
                                <p> {getTranslation(lang, "Section")}</p>
                                <div className="status">
                                  <span>{e.section}</span>
                                </div>
                              </div>
                              <div className="rfq_li_date">
                                <p>{getTranslation(lang, "status")}</p>
                                <div className="status">
                                  <span>{e.noti_status}</span>
                                </div>
                              </div>
                              <div className="rfq_li_date">
                                <p>{getTranslation(lang, "dateRfq")}</p>

                                <div>{e.reg_date.substr(0, 10)}</div>
                              </div>
                              <div className="rfq_li_confirm_require">
                                <div></div>
                                <button
                                  onClick={() =>
                                    changeRead(e.link_url_kr, e.noti_id, router)
                                  }
                                >
                                  Details
                                </button>{" "}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div>
                        <div className="rfq_empty">
                          {getTranslation(lang, "noMessage")}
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
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const serverSideSwitchData = await fetchServerSideSwitchData(token);
  return {
    props: {
      serverSideSwitchData,
    },
  };
}
