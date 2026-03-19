import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import {
  Text,
  Button,
  Select,
  Box,
  Radio,
  RadioGroup,
  Input,
} from "@chakra-ui/react";
import Grid from "@toast-ui/react-grid";
import TuiGrid from "tui-grid";
import { decodeToken } from "../../provider/auth";
import {
  GetCookie,
  changeAttributeColors,
  getCurrentMonthName,
} from "../../provider/common";
import { useRouter } from "next/router";

import style from "../../styles/Home.module.css";
import Btn from "../common/btn";
import Pagination from "react-js-pagination";
import Swal from "sweetalert2";
import "tui-grid/dist/tui-grid.min.css";
import "tui-date-picker/dist/tui-date-picker.css";
import "tui-time-picker/dist/tui-time-picker.css";

import "axios-progress-bar/dist/nprogress.css";
import "react-datepicker/dist/react-datepicker.css";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";
import SimplePieChart from "../chart/simplepiechart";
import { useNotification } from "../../provider/notificationContext";
import useTuiGridThemeWhite from "../../hooks/useTuiGridThemeWhite";

// 전역변수
const axios = require("axios").default;
// Toast-ui에서 사용하는 Grid css EN이 의미가 없는게 그림을 그리기전에 다 만들어 버림 그래서 주석 처리
// TuiGrid.setLanguage("en");

// 순번표시 렌더러
export class EstimateDataNumCustomRenderer {
  constructor(props) {
    const rootDom = document.createElement("div");
    const row = props.grid.getRow(props.rowKey);
    rootDom.style.overflow = "hidden";
    this.el = rootDom;
    // set instance property for grid
    this.grid = props.grid;
    this.props = props;
    this.row = row;
    if (props.columnInfo.renderer.options) {
      this.click = props.columnInfo.renderer.options.handler;
    }
    this.render(props);
  }

  getElement() {
    return this.el;
  }

  onClick() {
    if (this.click) {
      this.click(this.props);
    }
  }

  render() {
    let element;
    if (this.row.data_type === "parent") {
      element = <span>{this.props.value}</span>;
    } else {
      element = this.props.rowKey + 1;
    }
    ReactDOM.render(element, this.el);
  }
}

// 요청수량 렌더러
export class EstimateCustomCommonRenderer {
  constructor(props) {
    this.el = document.createElement("span");
    const { type } = props.columnInfo.renderer.options;
    this.type = type;
    this.value = this.formatter(props);
    this.render(props);
  }

  getElement() {
    return this.el;
  }

  formatter(props) {
    if (this.type === "number") {
      return Number(props.value).toLocaleString();
    } else if (this.type === "float") {
      return props.value > 100
        ? Number(props.value).toLocaleString()
        : Number(props.value).toLocaleString();
    } else {
      return isNaN(props.value)
        ? props.value
        : Number(props.value).toLocaleString();
    }
  }

  render(props) {
    if (props.value) {
      if (this.type === "number" || this.type === "float") {
        let val = props.value.toString().replace(",", "");
        if (isNaN(val) !== false) {
          Swal.fire("숫자만 입력 가능합니다");
          return false;
        }
      }
      let value = this.formatter(props);
      // 입력된 값으로 변경
      this.el.textContent = value;
    } else {
      this.el.textContent = "";
    }
    this.el.classList.add("ml-2");
    this.el.classList.add("mr-2");
  }
}

// 견적서 tui grid
export default function PurchaseStatusGrid(props) {
  const ref = useRef();
  useTuiGridThemeWhite();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(null);
  const [data, setData] = useState();
  const [value, setValue] = useState("partnumber");
  const [text, setText] = useState("");
  const [checkBox, setCheckBox] = useState("all");

  const router = useRouter();
  const lang = detectLanguage(router);
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { fetchNotiCount } = useNotification();

  const fetchData = async () => {
    setIsLoading(true);

    try {
      const token = await GetCookie("ondaPcToken");
      const country = lang === "en" ? "en" : "kr";
      // API 호출 예시
      const URL =
        process.env.ONDA_API_URL +
        "/api/order/buyerStatusOndaparts?type=all&country=" +
        `${country}`;

      const response = await axios.get(URL, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ` + token,
        },
      });
      const result = response.data.data;
      setChartData(result);
    } catch (error) {
      console.error("데이터 로드 실패:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // 데이터 로드
  const loadData = async () => {
    // 토큰 설정 -> 해당 유저 it_maker 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);

    const company_id = tokenInfo.payload.company_id;
    let URL = `${process.env.ONDA_API_URL}/api/order/sellerOndaparts?offset=${perPage}&page=${page}&orderStatusType=complete_date&start_date=&end_date=&seller=all&type=${checkBox}&search=${value}&name=${text}&company_id=${company_id}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    if (res.data.data.length > 0) {
      if (Math.ceil(res.data.data_length / perPage) < page) {
        setPage(1);
        return;
      }
    }

    setData(res.data.data);
    setPerPage(perPage);
    setTotal(res.data.data_length);
  };

  const loadDataWithSearch = async (customText) => {
    // 토큰 설정 -> 해당 유저 it_maker 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);

    const company_id = tokenInfo.payload.company_id;
    let URL = `${process.env.ONDA_API_URL}/api/order/sellerOndaparts?offset=${perPage}&page=${page}&orderStatusType=complete_date&start_date=&end_date=&seller=all&type=${checkBox}&search=${value}&name=${customText}&company_id=${company_id}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    if (res.data.data.length > 0) {
      if (Math.ceil(res.data.data_length / perPage) < page) {
        setPage(1);
        return;
      }
    }

    setData(res.data.data);
    setPerPage(perPage);
    setTotal(res.data.data_length);
  };

  const no = getTranslation(lang, "no");
  const partnumber = getTranslation(lang, "originalPartnumber");
  const brand = getTranslation(lang, "marketplaceManufcaturer");
  const seller = getTranslation(lang, "seller");
  const sellerPartnumber = getTranslation(lang, "originalSellerPartnumber");
  const orderNumber = getTranslation(lang, "orderNumber");
  const orderQty = getTranslation(lang, "orderQty");
  const status = getTranslation(lang, "status");
  const quantity = getTranslation(lang, "reqquantity");
  const requestPrice = getTranslation(lang, "requestPrice");
  const totalPrice = getTranslation(lang, "totalPrice");
  const datecode = getTranslation(lang, "datecode");
  const PackageCase = getTranslation(lang, "PackageCase");
  const leadTime = getTranslation(lang, "leadTime");
  const orderAmount = getTranslation(lang, "orderAmount");
  const releaseDate = getTranslation(lang, "releaseDate");
  const salesClosingDate = getTranslation(lang, "salesClosingDate");
  const note = getTranslation(lang, "note");
  const columnStatusOptions = {
    header: status,
    name: lang === "en" ? "state_en" : "state_kr",
    width: 130,
    align: "center",
    className: "font12",
  };

  const currency = getTranslation(lang, "currency");
  // 컬럼 설정
  const columns = [
    {
      header: no,
      name: "data_num",
      width: 30,
      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },
      filter: "select",
    },
    {
      header: orderNumber,
      name: "od_id",
      className: "font12 text-center",
      width: 80,
      hidden: false,
      filter: "select",
    },

    {
      header: partnumber,
      name: "partnumber",
      className: "font12 text-center",
      hidden: false,
      width: 150,
    },
    {
      header: sellerPartnumber,
      name: "partnumber_seller",
      className: "font12 text-center",
      hidden: false,
      width: 150,
    },
    columnStatusOptions,
    {
      header: brand,
      name: "manufacturer",
      className: "font12 text-center",
      hidden: false,
      minWidth: 60,
    },
    {
      header: seller,
      name: "name",
      className: "font12 text-center",
      hidden: true,
      minWidth: 60,
    },
    {
      header: quantity,
      name: "quantity",
      className: "font12 text-center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      hidden: false,
      width: 60,
    },
    {
      header: orderQty,
      name: "stock",
      className: "font12 text-center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      hidden: false,
      width: 60,
    },
    {
      header: requestPrice,
      name: "onda_price",
      className: "font12 text-center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      align: "center",
      width: 80,
      className: "font-12",
    },
    {
      header: orderAmount,
      name: "TOTAL_SUM",
      hidden: false,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      minWidth: 60,
      filter: "select",
    },
    {
      header: currency,
      name: "onda_price_currency",
      hidden: false,
      className: "font12 text-center",
      width: 80,
      hidden: false,
    },
    {
      header: datecode,
      name: "dc",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: PackageCase,
      name: "packaging",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: leadTime,
      name: "leadtime",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: releaseDate,
      name: "COMPLETE_DATE",
      className: "font12",
      hidden: false,
      width: 90,
    },
    {
      header: salesClosingDate,
      name: "TAX_DATE",
      className: "font12",
      hidden: false,
      width: 90,
    },
    {
      header: note,
      name: "note",
      className: "font12",
      hidden: false,
      width: 200,
    },
  ];

  const handlePageChange = async (page) => {
    setPage(page);
  };
  // select 박스 부풒번호 및 제조사 선택칸
  const onSelect = (e) => {
    setValue(e.target.value);
  };
  const searchText = useCallback((e) => {
    setText(e.target.value);
  });
  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  const _handleSearch = async () => {
    setPage(1);
    await loadData();
  };

  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  const handleRadio = async (e) => {
    setCheckBox(e);
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);

    const company_id = tokenInfo.payload.company_id;

    let URL = `${process.env.ONDA_API_URL}/api/order/sellerOndaparts?offset=${perPage}&page=1&orderStatusType=complete_date&start_date=&end_date=&seller=all&type=${e}&search=${value}&name=${text}&company_id=${company_id}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });
    setPage(1);
    setData(res.data.data);
    setPerPage(perPage);
    setTotal(res.data.data_length);
  };

  const sendReadUrl = async () => {
    try {
      let readBody = {
        link_url: router.asPath,
      };

      const readURL = process.env.ONDA_API_URL + "/api/noti/url";
      const readRes = await axios.patch(readURL, readBody, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (readRes.status == 200) {
        fetchNotiCount();
      }
    } catch (e) {
      console.log("err" + e);
    }
  };

  useEffect(() => {
    if (!router.isReady) return;

    const initialKeyword = router.query.partnumber?.toString() || "";
    const state = router.query.state?.toString();

    if (initialKeyword) {
      // 쿼리에서 keyword가 있는 경우 → 바로 검색용 loadData만 실행
      setText(initialKeyword);
      loadDataWithSearch(initialKeyword);
    } else if (state) {
      handleRadio(state);
    } else {
      // 쿼리 없음 → 일반 전체 로딩
      loadData();
    }

    fetchData(); // 통계 차트 등은 항상 호출
    sendReadUrl();
    TuiGrid.setLanguage(lang === "en" ? "en" : "ko");
  }, [router.isReady, page, perPage]);

  return (
    <>
      <div className="mb-5 estimate-detail__body purchase_body">
        <div id="condition_container">
          <div className="search_wrap">
            <div className="search_container">
              <Box className="search_container_box">
                <Select width="120px" onChange={onSelect} value={value}>
                  <option value="partnumber">
                    {getTranslation(lang, "partnumber")}
                  </option>
                  <option value="manufacturer">
                    {getTranslation(lang, "marketplaceManufcaturer")}
                  </option>
                </Select>
                <Input
                  placeholder={getTranslation(lang, "searchFilterNoti")}
                  onChange={searchText}
                  value={text}
                  onKeyPress={_handleEnter}
                />
                <button onClick={_handleSearch}>
                  {getTranslation(lang, "search")}
                </button>
              </Box>
            </div>
            <div className="radio_container radio_container_five">
              <RadioGroup
                defaultValue="all"
                onChange={handleRadio}
                value={checkBox}
              >
                {" "}
                <Radio value="all">{getTranslation(lang, "all")}</Radio>
                <Radio value="placed">{getTranslation(lang, "placed")}</Radio>
                <Radio value="confirmed">
                  {getTranslation(lang, "delivered")}
                </Radio>
                <Radio value="shipped">{getTranslation(lang, "shipped")}</Radio>
                <Radio value="cancelled">
                  {getTranslation(lang, "cancelled")}
                </Radio>
              </RadioGroup>
            </div>
          </div>
          <div className="search_graph" id="simplechart_wrap_three">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title={lang === "en" ? "total" : "총"}
            />
          </div>
        </div>
        <div className="search_cnt">
          <div className="quote_view_cnt">
            <Select onChange={_handlePerPage} value={perPage}>
              <option value="10">10{getTranslation(lang, "viewName")}</option>
              <option value="30">30{getTranslation(lang, "viewName")}</option>
              <option value="50">50{getTranslation(lang, "viewName")}</option>
              <option value="100">100{getTranslation(lang, "viewName")}</option>
              <option value="200">200{getTranslation(lang, "viewName")}</option>
              <option value="300">300{getTranslation(lang, "viewName")}</option>
              <option value="500">500{getTranslation(lang, "viewName")}</option>
            </Select>
          </div>
        </div>
        <div className={style.order_conditions_table} id="purchase_mgnt_body">
          <Grid
            ref={ref}
            data={data}
            columns={columns}
            columnOptions={{ resizable: true }}
            heightResizable={true}
            w="100%"
            treeColumnOptions={{
              name: "partnumber",
              useIcon: false,
              useCascadingCheckbox: true,
            }}
            rowHeaders={[{ type: "checkbox", checked: false }]}
            refresh={() => loadData()}
            bodyHeight={350}
          />
        </div>
        {total == 0 ? (
          ""
        ) : (
          <div className="menu_pagination">
            <Pagination
              activePage={page}
              itemsCountPerPage={perPage}
              totalItemsCount={total}
              pageRangeDisplayed={5}
              prevPageText={"‹"}
              nextPageText={"›"}
              onChange={handlePageChange}
            />
          </div>
        )}
      </div>
    </>
  );
}
