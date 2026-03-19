import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Text,
  Button,
  Radio,
  RadioGroup,
  Stack,
  Box,
  Select,
  Input,
} from "@chakra-ui/react";
import Grid from "@toast-ui/react-grid";
import ReactDOM from "react-dom";
import TuiGrid from "tui-grid";
import { decodeToken } from "../../provider/auth";
import style from "../../styles/Home.module.css";

import { useRouter } from "next/router";
import Pagination from "react-js-pagination";
import Btn from "../common/btn";
import Swal from "sweetalert2";
import "tui-grid/dist/tui-grid.min.css";
import "axios-progress-bar/dist/nprogress.css";
import { GetCookie, getCurrentMonthName } from "../../provider/common";
import SimplePieChart from "../chart/simplepiechart";
import ProgressModal from "../common/ProgressModal";
import useTuiGridThemeWhite from "../../hooks/useTuiGridThemeWhite";

// 전역변수
const axios = require("axios").default;
// Toast-ui에서 사용하는 Grid css
TuiGrid.setLanguage("en");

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
          Swal.fire("Only numbers are allowed.");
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

async function _handleExcelDownloadCondition() {
  console.log(1);
  const word = window.location.search.split("&type=");
  let e = word[1];
  const token = await GetCookie("ondaPcToken");
  const tokenInfo = await decodeToken(token);
  const orderInfoId = tokenInfo.payload.company_id;
  const fileName = "ondaparts_quotation.xlsx";

  if (e === "replytomasterpanda") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/quotationEnglish/ondaparts?companyid=${orderInfoId}&type=replytomasterpanda`;

    fetch(reqUrl)
      .then((resp) => resp.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        // the filename you want
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        Swal.fire("Excel download completed.");
      })
      .catch(() => Swal.fire("Download error"));
  }

  if (e === "incomplete") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/quotationEnglish/ondaparts?companyid=${orderInfoId}&type=incomplete`;

    fetch(reqUrl)
      .then((resp) => resp.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        // the filename you want
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        Swal.fire("Excel download completed.");
      })
      .catch(() => Swal.fire("Download error"));
  }
  if (e === "requotation") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/quotationEnglish/ondaparts?companyid=${orderInfoId}&type=requotation`;

    fetch(reqUrl)
      .then((resp) => resp.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        // the filename you want
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        Swal.fire("Excel download completed.");
      })
      .catch(() => Swal.fire("Download error"));
  }
  if (e === "rereply") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/quotationEnglish/ondaparts?companyid=${orderInfoId}&type=rereply`;

    fetch(reqUrl)
      .then((resp) => resp.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        // the filename you want
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        Swal.fire("Excel download completed.");
      })
      .catch(() => Swal.fire("Download error"));
  }

  if (e === undefined || e === "all") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/quotationEnglish/ondaparts?companyid=${orderInfoId}&type=all`;

    fetch(reqUrl)
      .then((resp) => resp.blob())
      .then((blob) => {
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.style.display = "none";
        a.href = url;
        // the filename you want
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        Swal.fire("Excel download completed.");
      })
      .catch(() => Swal.fire("Download error"));
  }
}

async function downloadFile() {
  // 토큰 설정 -> 해당 유저 it_maker 값 필요
  const token = await GetCookie("ondaPcToken");
  const tokenInfo = await decodeToken(token);
  const mbid = tokenInfo.payload.company_id;

  let reqUrl =
    process.env.ONDA_API_URL +
    "/api/excel/download/partner/quotationEnglish/ondaparts?companyid=" +
    mbid +
    "&type=all";
  let fileName = "ondaparts_quotation_status.xlsx";

  fetch(reqUrl)
    .then((resp) => resp.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.style.display = "none";
      a.href = url;
      // the filename you want
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      Swal.fire("Document download completed.");
    })
    .catch(() => Swal.fire("Download error"));
}
// 견적서 tui grid
export default function QuotationConditionsTable(e) {
  const ref = useRef();
  useTuiGridThemeWhite();
  const [data, setData] = useState();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(null);
  const [completion, setCompletion] = useState("");
  const [incompletion, setInCompletion] = useState("");
  const [text, setText] = useState("");
  const [value, setValue] = useState("partnumber");
  const [checkBox, setCheckBox] = useState("all");
  const router = useRouter();
  // 부품번호 제조사 선태하면 변경되는 값
  const [currentState, setCurrentState] = useState("all");
  //
  const [currentMonthName, setCurrentMonthName] = useState("");
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // 프로그레스바 정의
  const [isProgressOpen, setProgressOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(0);
  const fetchData = async () => {
    setIsLoading(true);

    try {
      const token = await GetCookie("ondaPcToken");
      // API 호출 예시
      const URL =
        process.env.ONDA_API_URL +
        "/api/quotation/quotationReplyStatusOndaparts?type=all&country=en";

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

  const loadData = async () => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;

    setCurrentMonthName(await getCurrentMonthName());

    // 온다파츠 견적 회신 리스트(총 데이터)
    // 처음 reload될 때 보여지는 화면
    let URL =
      process.env.ONDA_API_URL +
      "/api/quotation/id/detail/count/ondaparts/" +
      `${quotationInfoId}?offset=${perPage}&page=${page}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    const word = window.location.search.split("&type=");
    let e = word[1];

    // 견적완료 및 미완료 radio bo의 data를 보여주기 위해선
    // 첫 화면 setData의 위치를 불가피하게 맨 위로 보내게 됨
    // setData(res.data.data);
    if (res.data.data == 0) {
      setData("undefined");
    }
    // 검색조건에 맞는 데이터가 있을 때
    if (res.data.data.length > 0) {
      setData(res.data.data);
    }

    setPerPage(perPage);

    //견적 상황판 완료 및 미완료 금액 설정
    const quotationMoneyURL =
      process.env.ONDA_API_URL + "/api/quotation/partner/sum";
    let body = { it_maker: quotationInfoId };
    const quotationRes = await axios.post(quotationMoneyURL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    setInCompletion(quotationRes.data.data.incompleteSum);
    setCompletion(quotationRes.data.data.completeSum);
  };

  // 부품 및 제조사 검색시 동작하는 로직
  const loadPartnumberManufacturer = async () => {
    // 부품번호 및 제조사 값을 가져와야 한다.
    setCurrentState("first");

    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;

    let searchURL =
      process.env.ONDA_API_URL +
      "/api/quotation/id/detail/count/ondaparts/" +
      `${quotationInfoId}?offset=${perPage}&page=${page}&search=${value}&name=${text}&type=${checkBox}`;
    const res = await axios.get(searchURL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    // 검색조건에 맞는 데이터가 있을 때
    if (res.data.data.length > 0) {
      setData(res.data.data);
    }
    // 검색조건에 맞는 데이터가 없을 때
    if (res.data.data == 0) {
      setData("undefined");
    }

    setTotal(res.data.data_length);
  };

  // 상태 조건 검색 상태 변경시 동작하는 로직
  const loadDataButtonStatus = async (e) => {
    setCurrentState("second");
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;
    // 견적 완료 및 미완료 radio box 누를 때의 견적 회신 리스트
    // 견적 완료 및 미완료 전체 리스트
    let URL =
      process.env.ONDA_API_URL +
      "/api/quotation/id/detail/count/ondaparts/" +
      `${quotationInfoId}?offset=${perPage}&page=${page}&type=${e}` +
      (text ? `&name=${text}&search=${value}` : "");
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    // 다른 조건의 페이지네이션에서 없는 페이지인 상태로 해당 조건 전환할 때,
    // ex) 전체 설정 5페이 -> 견적 완료인 상태로 5페이지로 이동 but, 견적 완료에서 5페이지가 없다
    // 강제로 페이지 1로 보냄
    // 데이터가 있을 때
    // 데이터가 있을 때
    if (res.data.data.length > 0) {
      setData(res.data.data);
    }
    // 데이터가 없을 때
    if (res.data.data == 0) {
      setData("undefined");
    }

    if (Math.ceil(res.data.data_length / perPage) < page) {
      setPage(1);
      return;
    }
    setPage(page);
    setTotal(res.data.data_length);
  };

  // 컬럼 설정
  const columns = [
    {
      header: "No",
      name: "data_num",
      width: 30,
      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },
    },
    {
      header: "Quote No",
      name: "rply_id",
      className: "font12 text-center",

      width: 80,
      hidden: false,
      filter: "select",
    },

    {
      header: "Part Number",
      name: "partnumber",
      className: "font12 text-center",
      hidden: false,
      minWidth: 150,
    },
    {
      header: "Seller Part Number",
      name: "partnumber_seller",
      className: "font12 text-center",
      hidden: false,
      minWidth: 150,
    },
    {
      header: "Status",
      name: "state_en",
      hidden: false,
      width: 70,
      align: "center",
    },
    {
      header: "MFR",
      name: "manufacturer",
      className: "font12 text-center",
      hidden: false,
      minWidth: 80,
    },
    {
      header: "Supplier",
      name: "name",
      className: "font12 text-center",
      hidden: true,
      minWidth: 70,
    },
    {
      header: "Request Q'ty",
      name: "quantity",
      className: "font12 text-center",
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 70,
    },
    {
      header: "Quote Q'ty",
      name: "stock",
      className: "font12 text-center",
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 70,
    },
    {
      header: "Quote U/Price",
      name: "cost_price",
      className: "font12 text-center",
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 60,
      className: "font-12",
    },

    {
      header: "Amount",
      name: "quotation_sum",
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
      header: "Currency",
      name: "cost_price_currency",
      className: "font12 text-center",
      hidden: false,
      minWidth: 20,
    },
    {
      header: "Date Code",
      name: "dc",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "Package/Case",
      name: "packaging",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "Lead Time",
      name: "leadtime",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "Issue Date",
      name: "CREATE_DATE",
      className: "font12",
      hidden: false,
      width: 90,
    },
    {
      header: "Remarks",
      name: "note",
      className: "font12",
      hidden: false,
      width: 200,
    },
  ];

  // 전체 페이지 설정
  const handlePageChange = (page) => {
    setPage(page);
    // const word = window.location.search.split("&type=");
    // let e = word[1];
    // console.log("out " + page);
    // router.push(
    //   `/quotation/quotation_conditions?offset=${perPage}&Page=${page}&type=${e}`
    // );
  };

  // radio box 클릭 이벤트
  const handleRadio = async (e) => {
    loadDataButtonStatus(e);
    router.push(
      `/en/quotation/quotation_condition_en?offset=${perPage}&Page=${page}&type=${e}`
    );
    setCheckBox(e);
  };

  // select 박스 부풒번호 및 제조사 선택칸
  const onSelect = (e) => {
    setValue(e.target.value);
  };

  // 검색어 입력 검색
  const searchText = useCallback((e) => {
    setText(e.target.value);
  });

  // 조회 버튼 클릭 시 이벤트
  const _handleSearch = async () => {
    loadPartnumberManufacturer();
    router.push(
      `/en/quotation/quotation_condition_en?offset=${perPage}&Page=${page}&search=${value}&name=${text}&type=${checkBox}`
    );
    setPage(1);
  };
  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };
  const progressUi = async (e) => {
    try {
      // 1. 모달 먼저 열기
      setProgressValue(0);
      setProgressOpen(true);

      // 2. Progress 증가 시작
      const interval = setInterval(() => {
        setProgressValue((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setProgressOpen(false);
            return 100;
          }
          return prev + 5;
        });
      }, 10);
    } catch (e) {
      console.log("err " + e);
    }
  };

  //갱신
  const reLoadData = async (e) => {
    try {
      progressUi();
      // 초기에 검색시에
      if (currentState === "all") {
        loadData();
      }
      // 부품 및 제조사 검색
      if (currentState === "first") {
        loadPartnumberManufacturer();
      }
      // 상태 조건 검색
      if (currentState === "second") {
        loadDataButtonStatus(e);
      }
      // 기간 검색
      if (currentState === "third") {
        loadSerachData();
      }
    } catch (e) {
      console.log("err " + e);
    }
  };

  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  useEffect(() => {
    // 데이터 로드 (가장 처음 화면 구성)
    const loadDataFirst = async () => {
      const token = await GetCookie("ondaPcToken");
      const tokenInfo = await decodeToken(token);
      const quotationInfoId = tokenInfo.payload.company_id;
      let URL =
        process.env.ONDA_API_URL +
        "/api/quotation/id/detail/count/ondaparts/" +
        `${quotationInfoId}?offset=${perPage}&page=${page}`;

      const res = await axios.get(URL, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer` + token,
        },
      });

      if (res.data.data == 0) {
        setData("undefined");
      }
      // 검색조건에 맞는 데이터가 있을 때
      if (res.data.data.length > 0) {
        setData(res.data.data);
      }
      setTotal(res.data.data_length);
    };

    if (total === null) {
      loadDataFirst();
    }

    // 초기에 검색시에
    if (currentState === "all") {
      loadData();
    }
    // 부품 및 제조사 검색
    if (currentState === "first") {
      loadPartnumberManufacturer();
    }
    // 상태 조건 검색
    if (currentState === "second") {
      const word = window.location.search.split("&type=");
      let e = word[1];
      loadDataButtonStatus(e);
    }
    fetchData();
  }, [page, perPage]);

  if (data !== "undefined") {
    return (
      <>
        {/* 견적상황판 검색위젯 시작 */}
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>Completed Amount({currentMonthName})</Text>
              <Text> {completion}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>Uncompleted RFQs({currentMonthName})</Text>
              <Text>{incompletion}</Text>
            </div>
          </div>
        </div>
        <div id="condition_container">
          <div className="search_wrap search_wrap_two">
            <div className="search_container">
              <Box className="search_container_box">
                <Select width="120px" onChange={onSelect} value={value}>
                  <option value="partnumber">Part Number</option>
                  <option value="manufacturer">Manufacturer</option>
                </Select>
                <Input
                  placeholder="Search by Part Number, Manufacturer"
                  onChange={searchText}
                  value={text}
                  onKeyPress={_handleEnter}
                />
                <button onClick={_handleSearch}>Search</button>
              </Box>

              <div className="radio_container quote_condition_radio">
                <RadioGroup
                  defaultValue="all"
                  onChange={handleRadio}
                  value={checkBox}
                >
                  <Radio value="all">All</Radio>
                  <Radio value="incomplete">RFQ</Radio>
                  <Radio value="replytomasterpanda">Completed</Radio>
                  <Radio value="requotation">Re-RFQ</Radio>
                  <Radio value="rereply">Re-Completed</Radio>
                </RadioGroup>
              </div>
            </div>
          </div>
          <div className="search_graph en_ver" id="simplechart_wrap_four">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title="Total"
            />
          </div>
        </div>
        <div className="mb-5 estimate-detail__body">
          <div className={style.quotation_conditions_btns}>
            <div className={style.estimate_detail_left}>
              {" "}
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={_handleExcelDownloadCondition}
              >
                Excel Download(Status)
              </Button>
            </div>
            <div className={style.quotation_conditions_btns_right}>
              <div></div>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={reLoadData}
              >
                Refresh
              </Button>
              <div className="quote_view_cnt">
                <Select onChange={_handlePerPage} value={perPage}>
                  <option value="10">10 items</option>
                  <option value="30">30 items</option>
                  <option value="50">50 items</option>
                  <option value="100">100 items</option>
                  <option value="200">200 items</option>
                  <option value="300">300 items</option>
                  <option value="500">500 items</option>
                </Select>
              </div>
            </div>
          </div>
          {/* 검색상황판 검색위젯 끝 */}
          <Box width="100%">
            <Grid
              templateColumns="1fr" // 윈도우 창 크기에 맞춰 컬럼 너비 자동 조절
              height="80vh"
              ref={ref}
              data={data}
              columns={columns}
              columnOptions={{ resizable: true }}
              rowHeaders={[{ type: "checkbox", checked: false }]}
              bodyHeight={350}
              heightResizable={true}
            />
          </Box>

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
        </div>
        <ProgressModal
          isOpen={isProgressOpen}
          onClose={() => setProgressOpen(false)}
          progressValue={progressValue}
          message="Processing"
        />
      </>
    );
  } else {
    return (
      <>
        {/* 견적상황판 검색위젯 시작 */}
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>Completed Amount({currentMonthName})</Text>
              <Text> {completion}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>Uncompleted RFQs({currentMonthName})</Text>
              <Text>{incompletion}</Text>
            </div>
          </div>
          <div id="condition_container">
            <div className="search_wrap search_wrap_two">
              <div className="search_container">
                <Box className="search_container_box">
                  <Select width="120px" onChange={onSelect} value={value}>
                    <option value="partnumber">Part Number</option>
                    <option value="manufacturer">Manufacturer</option>
                  </Select>
                  <Input
                    placeholder="Search by Part Number, Manufacturer"
                    onChange={searchText}
                    value={text}
                    onKeyPress={_handleEnter}
                  />
                  <button onClick={_handleSearch}>Search</button>
                </Box>

                <div className="radio_container quote_condition_radio">
                  <RadioGroup
                    defaultValue="all"
                    onChange={handleRadio}
                    value={checkBox}
                  >
                    <Radio value="all">All</Radio>
                    <Radio value="incomplete">RFQ</Radio>
                    <Radio value="replytomasterpanda">Completed</Radio>
                    <Radio value="requotation">Re-RFQ</Radio>
                    <Radio value="rereply">Re-Completed</Radio>
                  </RadioGroup>
                </div>
              </div>
            </div>
            <div className="search_graph" id="simplechart_wrap_four">
              <SimplePieChart
                chartData={chartData}
                onRefresh={fetchData}
                isLoading={isLoading}
                title="Total"
              />
            </div>
          </div>
        </div>
        <div className="mb-5 estimate-detail__body">
          <div className={style.quotation_conditions_btns}>
            <div className={style.estimate_detail_left}>
              {" "}
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={_handleExcelDownloadCondition}
              >
                Excel Download(Status){" "}
              </Button>
            </div>
            <div className={style.quotation_conditions_btns_right}>
              <div></div>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={reLoadData}
              >
                Refresh
              </Button>
              <div className="quote_view_cnt">
                <Select onChange={_handlePerPage} value={perPage}>
                  <option value="10">10 items</option>
                  <option value="30">30 items</option>
                  <option value="50">50 items</option>
                  <option value="100">100 items</option>
                  <option value="200">200 items</option>
                  <option value="300">300 items</option>
                  <option value="500">500 items</option>
                </Select>
              </div>
            </div>
          </div>
          {/* 검색상황판 검색위젯 끝 */}
          <Grid
            ref={ref}
            columns={columns}
            columnOptions={{ resizable: true }}
            rowHeaders={[{ type: "checkbox", checked: false }]}
          />
        </div>
        <ProgressModal
          isOpen={isProgressOpen}
          onClose={() => setProgressOpen(false)}
          progressValue={progressValue}
          message="Processing"
        />
      </>
    );
  }
}
