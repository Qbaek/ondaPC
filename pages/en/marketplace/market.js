import {
  Box,
  Text,
  Link,
  List,
  ListItem,
  Image,
  Center,
  RadioGroup,
  Radio,
  Breadcrumb,
  BreadcrumbItem,
} from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTruck, faStar } from "@fortawesome/free-solid-svg-icons";
import React, { useState, useEffect } from "react";
import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import BaseLayout from "../../../components/base_layout_global";
import Pagination from "react-js-pagination";
import SwiperCore, { EffectFade, Navigation } from "swiper";
import { useRouter } from "next/router";
SwiperCore.use([Navigation, EffectFade]);

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
import { GetCookie } from "../../../provider/common";
import Select from "react-select";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";

export default function MarketPlace() {
  const router = useRouter();
  const axios = require("axios").default;
  const [keyword, setKeyword] = useState("");

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(20);
  const [totalCount, setTotalCount] = useState("");
  const [data, setData] = useState("");
  const [noneSearchShow, setNoneSearchShow] = useState(false);

  const [isLoginCheck, setIsLoginCheck] = useState("");

  const [sequence, setSequence] = useState("new");

  // 검색 유형 상태 추가
  const [searchType, setSearchType] = useState("it_name");

  // 검색 유형 옵션
  const searchTypeOptions = [
    { value: "partnumber", label: "Part Number" },
    { value: "manufacturer", label: "Manufacturer" },
  ];

  const [sortOption, setSortOption] = useState({
    byName: "it_time",
    bySort: "DESC",
  });

  const lang = detectLanguage(router);

  const sequenceMap = {
    new: { byName: "it_time", bySort: "DESC" },
    name_first: { byName: "it_name", bySort: "ASC" },
    name_last: { byName: "it_name", bySort: "DESC" },
  };

  useEffect(() => {
    getData();
    handleLoginCheck();
  }, [page, sortOption]);

  // getData 함수 수정
  const getData = async () => {
    const { byName, bySort } = sortOption;

    const URL =
      process.env.ONDA_API_URL +
      `/api/marketplace?page=${page}&offset=${perPage}&keyword=${encodeURIComponent(
        keyword
      )}&orderbyname=${byName}&orderbysort=${bySort}&manufacturer=&keywordType=${searchType}`;
    const Res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
      },
    });
    setData(Res.data.data);
    setTotalCount(Res.data.data_length);
  };

  const searchKeyword = (e) => {
    setPage(1);
    // 검색 시 실제 industry 상태는 변경하지 않고 getData 함수에서 파라미터만 다르게 설정
    getData();
  };

  // 검색어 저장
  const saveKeyword = (e) => {
    setKeyword(e.target.value);
  };

  // 현재 페이지 나타내는 함수
  const handlePageChange = (page) => {
    window.scrollTo(0, 400);
    setPage(page);
  };

  const OnEnter = async (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      await searchKeyword();
    }
  };

  // 검색 유형 변경 핸들러
  const handleSearchTypeChange = (selectedOption) => {
    // 검색 유형 변경
    setSearchType(selectedOption.value);

    // 검색 유형이 변경될 때 검색어 처리
    if (selectedOption.value === "it_name") {
      // Manufacturer에서 Part Number로 변경 시
      setKeyword(""); // 검색어 초기화
    } else if (selectedOption.value === "it_brand") {
      // Part Number에서 Manufacturer로 변경 시
      setKeyword(""); // 검색어 초기화
    }
  };

  const checkSequence = (e) => {
    setSequence(e);
    const sortConfig = sequenceMap[e];
    if (sortConfig) {
      setSortOption(sortConfig);
    }
  };

  const handleLoginCheck = async () => {
    const isLogin = await GetCookie("isLogin");
    setIsLoginCheck(isLogin);
  };

  const combineBotAsked = async (datum) => {
    const basePath = `/en/marketplace/${datum.it_id}?code=${datum.it_id}`;
    router.push(basePath);
    return;
  };

  // 검색어를 입력받는 부분 (예: 폼이나 인풋 필드에서)
  const handleKeywordChange = (e) => {
    setKeyword(e.target.value);
  };

  // 검색 기능 실행 또는 이동 버튼 클릭 시 호출될 함수
  const handleSearch = () => {
    if (keyword.trim()) {
      const basePath =
        lang === "en" ? "/en/purchase/create" : "/purchase/create";
      const url = `${basePath}?partnumber=${encodeURIComponent(keyword)}`;
      router.push(url);
    }
  };

  return (
    <BaseLayout>
      <Breadcrumb className="goods_title_wrap">
        <BreadcrumbItem></BreadcrumbItem>
      </Breadcrumb>
      <Box className="mallCategory_wrap" id="marketplace_wrap">
        <>
          <Box className="market_wrap">
            <>
              <h1 id="marketplace_logo">
                <img
                  src="../../images/marketplace_logo.png"
                  alt="marketplace logo"
                  width="250"
                  height="auto"
                ></img>
              </h1>
              <div className="search_wrap market_search_wrap">
                <div className="search_container" id="marketplace_search">
                  <Box className="search_container_box">
                    {/* 검색 유형 Select 추가 */}
                    <Select
                      options={searchTypeOptions}
                      onChange={handleSearchTypeChange}
                      defaultValue={searchTypeOptions[0]}
                      className="search-type-select"
                      classNamePrefix="search-type"
                      isSearchable={false}
                      styles={{
                        container: (base) => ({
                          ...base,
                          minWidth: "150px",
                          marginRight: "10px",
                        }),
                      }}
                    />
                    <input
                      value={keyword}
                      onChange={saveKeyword}
                      placeholder={getTranslation(lang, "searchFilterNoti")}
                      onKeyPress={OnEnter}
                      className="market_search_input"
                    />
                    <button text="조회" onClick={searchKeyword}>
                      Search
                    </button>
                  </Box>
                </div>
                <div className="radio_container">
                  <RadioGroup
                    defaultValue="new"
                    onChange={checkSequence}
                    value={sequence}
                  >
                    <Radio value="new">
                      {getTranslation(lang, "marketplaceFilterRecent")}
                    </Radio>
                    <Radio value="name_first">
                      {getTranslation(lang, "marketplaceFilterAZ")}
                    </Radio>
                    <Radio value="name_last">
                      {getTranslation(lang, "marketplaceFilterZA")}
                    </Radio>
                  </RadioGroup>
                </div>
              </div>
            </>

            {totalCount > 0 ? (
              <Box className="market_result">
                <Box>
                  <>
                    <Box className="mallCategory-list_container">
                      <List>
                        {data
                          ? data.map((datum) => (
                              <ListItem className="mallCategory-info">
                                <Box className="market_result_goods">
                                  <Box className="market_result_goods_detail">
                                    <Box className="mallCategory-info__box-info-desc">
                                      <Link
                                        onClick={() => combineBotAsked(datum)}
                                      >
                                        <span className="goods_brand">
                                          {datum.it_brand}
                                        </span>
                                        <strong>{datum.it_name}</strong>

                                        <Text>{datum.it_basic}</Text>
                                      </Link>
                                    </Box>
                                  </Box>

                                  <Box className="market_result_goods_detail">
                                    {router.asPath ===
                                    "/en/customer/marketplace" ? (
                                      <Box>
                                        {datum.it_soldout === 1 ? (
                                          <>
                                            <span className="goods_price">
                                              Stock
                                            </span>
                                            <b className="goods_count">0</b>
                                          </>
                                        ) : (
                                          <>
                                            <span className="goods_price">
                                              Stock
                                            </span>
                                            <b className="goods_count">
                                              {datum.it_stock_qty.toLocaleString()}{" "}
                                            </b>
                                          </>
                                        )}
                                      </Box>
                                    ) : (
                                      <Box>
                                        {datum.it_soldout === 1 ? (
                                          <>
                                            <span className="goods_price">
                                              {getTranslation(
                                                lang,
                                                "makretplaceStock"
                                              )}
                                            </span>
                                            <b className="goods_count">0</b>
                                          </>
                                        ) : (
                                          <>
                                            <span className="goods_price">
                                              {getTranslation(
                                                lang,
                                                "makretplaceStock"
                                              )}
                                            </span>
                                            <b className="goods_count">
                                              {datum.it_stock_qty.toLocaleString()}{" "}
                                            </b>
                                          </>
                                        )}
                                      </Box>
                                    )}
                                  </Box>
                                  <Box className="market_result_goods_detail">
                                    <>
                                      <span className="goods_price">
                                        MOQ{""}{" "}
                                        {datum.it_buy_min_qty.toLocaleString()}
                                      </span>
                                      <b
                                        className="goods_count"
                                        style={{ fontSize: "13.5px" }}
                                      >
                                        D/C{" "}
                                        {datum.dc && datum.dc.length > 0
                                          ? datum.dc
                                          : "-"}
                                      </b>
                                    </>
                                  </Box>

                                  <Box className="market_result_goods_detail">
                                    <Box className="mallCategory-info-list_item">
                                      <Box>
                                        <div className="goods_right">
                                          {getTranslation(
                                            lang,
                                            "marketplaceRelease"
                                          )}
                                        </div>
                                        <div className="goods_special">
                                          {getTranslation(
                                            lang,
                                            "marketplaceSpecialOffer"
                                          )}
                                        </div>
                                      </Box>
                                    </Box>
                                  </Box>

                                  <Box className="market_result_goods_detail">
                                    {datum.it_origin === null ||
                                    datum.it_origin === "null" ||
                                    datum.it_origin === "" ||
                                    datum.it_origin === undefined ||
                                    datum.it_origin === "undefined" ? (
                                      <Box
                                        href={datum.it_origin}
                                        isExternal="true"
                                        className="non-dataSheet goods_datasheet"
                                      >
                                        <>
                                          {" "}
                                          <Box className="goods_datasheet_non">
                                            <FontAwesomeIcon
                                              className="datasheet_icon"
                                              icon={faFilePdf}
                                            />
                                            {getTranslation(
                                              lang,
                                              "marketplaceDatasheet"
                                            )}
                                          </Box>
                                        </>
                                      </Box>
                                    ) : (
                                      <Link
                                        href={datum.it_origin}
                                        isExternal="true"
                                        className="goods_datasheet"
                                      >
                                        <>
                                          {" "}
                                          <Box className="goods_datasheet">
                                            <FontAwesomeIcon
                                              className="datasheet_icon"
                                              icon={faFilePdf}
                                            />
                                            {getTranslation(
                                              lang,
                                              "marketplaceDatasheet"
                                            )}
                                          </Box>
                                        </>
                                      </Link>
                                    )}

                                    <Link
                                      className={`flex-center`}
                                      style={{ margin: "0 5px" }}
                                    >
                                      {router.asPath ===
                                      "/en/customer/marketplace" ? (
                                        <Box
                                          className="goods_go_to_cart "
                                          onClick={() => combineBotAsked(datum)}
                                        >
                                          Send RFQ
                                        </Box>
                                      ) : (
                                        <Box
                                          className="goods_go_to_cart "
                                          onClick={() => combineBotAsked(datum)}
                                        >
                                          {getTranslation(
                                            lang,
                                            "marketplaceDetail"
                                          )}
                                        </Box>
                                      )}
                                    </Link>
                                  </Box>
                                </Box>
                              </ListItem>
                            ))
                          : ""}
                      </List>
                    </Box>
                  </>
                  <></>
                </Box>

                <Box className="market_lists_m">
                  {data
                    ? data.map((datum) => (
                        <div className="market_lists_li">
                          <div className="market_li_info">
                            <Link onClick={() => combineBotAsked(datum)}>
                              <strong>{datum.it_name}</strong>
                              <span className="goods_brand">
                                {datum.it_brand}
                              </span>
                              <Text>{datum.it_basic}</Text>
                            </Link>
                          </div>

                          <div className="market_li_offer">
                            {" "}
                            <div className="goods_right">
                              {getTranslation(lang, "marketplaceRelease")}
                              <FontAwesomeIcon
                                icon={faTruck}
                                color="#3e97ff;"
                              />{" "}
                            </div>
                            <div className="goods_special">
                              {getTranslation(lang, "marketplaceSpecialOffer")}
                              <FontAwesomeIcon icon={faStar} color="#ee3842" />
                            </div>
                          </div>

                          <div className="market_li_stock">
                            {datum.it_soldout === 1 ? (
                              <>
                                <span className="goods_price">
                                  {getTranslation(lang, "makretplaceStock")}
                                </span>
                                <b className="goods_count">
                                  0{getTranslation(lang, "makretplaceQuantity")}
                                </b>
                              </>
                            ) : (
                              <>
                                <span className="goods_price">
                                  {getTranslation(lang, "makretplaceStock")}
                                </span>
                                <b className="goods_count">
                                  {datum.it_stock_qty.toLocaleString()}{" "}
                                  {getTranslation(lang, "makretplaceQuantity")}
                                </b>
                              </>
                            )}
                          </div>
                          <div className="market_li_unit">
                            <div className="goods_multiple">
                              <span>multiple</span>
                              <em>{datum.it_buy_max_qty.toLocaleString()}</em>
                            </div>
                            <div>/</div>
                            <div className="goods_moq">
                              <span>moq</span>
                              <em>{datum.it_buy_min_qty.toLocaleString()}</em>
                            </div>
                          </div>
                          <div
                            className="market_li_stock"
                            style={{ marginTop: "5px" }}
                          >
                            <>
                              <span className="goods_price">Date Code</span>
                              <b className="goods_count">{datum.dc}</b>
                            </>
                          </div>

                          <div className="market_li_links">
                            {datum.it_origin === null ||
                            datum.it_origin === "null" ||
                            datum.it_origin === "" ||
                            datum.it_origin === undefined ||
                            datum.it_origin === "undefined" ? (
                              <Link
                                href={datum.it_origin}
                                isExternal="true"
                                className="non-dataSheet goods_datasheet"
                              >
                                <>
                                  {" "}
                                  <Box className="goods_datasheet_non">
                                    <FontAwesomeIcon
                                      className="datasheet_icon"
                                      icon={faFilePdf}
                                    />
                                    {getTranslation(
                                      lang,
                                      "marketplaceDatasheet"
                                    )}
                                  </Box>
                                </>
                              </Link>
                            ) : (
                              <Link
                                href={datum.it_origin}
                                isExternal="true"
                                className="goods_datasheet"
                              >
                                <>
                                  {" "}
                                  <Box className="goods_datasheet">
                                    <FontAwesomeIcon
                                      className="datasheet_icon"
                                      icon={faFilePdf}
                                    />
                                    {getTranslation(
                                      lang,
                                      "marketplaceDatasheet"
                                    )}
                                  </Box>
                                </>
                              </Link>
                            )}

                            <Link className={`flex-center`}>
                              <Box
                                className="goods_go_to_cart "
                                onClick={() => combineBotAsked(datum)}
                              >
                                {getTranslation(lang, "marketplaceDetail")}
                              </Box>
                            </Link>
                          </div>
                        </div>
                      ))
                    : ""}
                </Box>

                <Pagination
                  activePage={page}
                  itemsCountPerPage={perPage}
                  totalItemsCount={totalCount}
                  pageRangeDisplayed={5}
                  prevPageText={"‹"}
                  nextPageText={"›"}
                  onChange={handlePageChange}
                />
              </Box>
            ) : totalCount === 0 ? (
              <Box className="marketPlace_box">
                <Box className="marketPlace_empty">
                  <Image
                    className="noneSearch-img"
                    src="/images/warning 1.png"
                  />
                  <span
                    style={{
                      fontSize: "30px",
                      fontWeight: "bold",
                      textAlign: "center",
                    }}
                  >
                    {getTranslation(lang, "marketplaceNoData")}
                    <div
                      style={{
                        fontWeight: "bold",
                        display: "inline-block",
                        width: "fit-content",
                      }}
                    >
                      {keyword}
                    </div>
                  </span>
                  <div>
                    <button
                      onClick={handleSearch}
                      style={{
                        color: "#3182ce",
                        margin: "10px 0",
                      }}
                    >
                      Create RFQ
                    </button>
                  </div>
                </Box>
              </Box>
            ) : (
              ""
            )}
          </Box>
        </>

        {/* ============ 검색결과 데이터가 없을때  ============*/}
        <Box className={noneSearchShow ? "search" : "search-hidden"}>
          <Center>
            <Box className="noneSearch">
              <Image className="noneSearch-img" src="/images/warning 1.png" />
              <Text className="noneSearch-result">
                {getTranslation(lang, "marketplaceNoRegister")}
              </Text>
            </Box>
          </Center>
        </Box>
      </Box>
    </BaseLayout>
  );
}
