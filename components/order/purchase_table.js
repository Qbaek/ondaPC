import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import {
  Text,
  Button,
  Select,
  Box,
  Radio,
  RadioGroup,
  Stack,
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
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SimplePieChart from "../chart/simplepiechart";
import ProgressModal from "../common/ProgressModal";
import useTuiGridThemeWhite from "../../hooks/useTuiGridThemeWhite";

// 전역변수
const axios = require("axios").default;
// Toast-ui에서 사용하는 Grid css
TuiGrid.setLanguage("ko");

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

async function _handleExcelDownloadCondition() {
  const word = window.location.search.split("&type=");
  let e = word[1];
  const token = await GetCookie("ondaPcToken");
  const tokenInfo = await decodeToken(token);
  const orderInfoId = tokenInfo.payload.company_id;
  const fileName = "ondaparts_purchase.xlsx";

  if (e === "shipped") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=shipped`;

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }

  if (e === "confirmed") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=confirmed`;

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }
  if (e === "placed") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=placed`;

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }

  if (e === undefined || e === "all") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=all`;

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }
}

async function _handleExcelDownloadPeriod() {
  const word = window.location.search.split("&type=");
  const token = await GetCookie("ondaPcToken");
  const tokenInfo = await decodeToken(token);
  const orderInfoId = tokenInfo.payload.company_id;
  let typeWord = 0;
  let startWord;
  let end;
  let endWord;

  typeWord = word[1].split("&start_date")[0];
  startWord = word[1].split("&start_date")[1].split("&end")[0].split("=")[1];

  end = window.location.search.split("&end_date=");
  endWord = end[1];

  if (typeWord === "complete_date") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=complete_date&start_date=${startWord}&end_date=${endWord}`;
    let fileName = "ondaparts_purchase_completeDate.xlsx";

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }

  if (typeWord === "tax_date") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/order/ondaparts?companyId=${orderInfoId}&type=tax_date&start_date=${startWord}&end_date=${endWord}`;
    let fileName = "ondaparts_purchase_taxDate.xlsx";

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
        Swal.fire("엑셀 다운로드가 완료되었습니다.");
      })
      .catch(() => Swal.fire("다운로드 에러"));
  }
}

// 견적서 tui grid
export default function PurchaseAdminGrid(props) {
  const ref = useRef();
  useTuiGridThemeWhite();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(null);
  const [data, setData] = useState();

  const [released, setReleased] = useState("");
  const [inReleased, setInReleased] = useState("");
  const [cancelled, setCancelled] = useState("");
  const [text, setText] = useState("");
  // 부품번호 제조사 선태하면 변경되는 값
  const [currentState, setCurrentState] = useState("all");
  const [value, setValue] = useState("partnumber");
  const [date, setDate] = useState("complete_date");
  const [checkBox, setCheckBox] = useState("all");
  const [startDate, setStartDate] = useState(new Date().setDate(1));
  const [endDate, setEndDate] = useState(new Date().setDate(31));
  const router = useRouter();
  const [closeExcel, setCloseExcel] = useState("");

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
        "/api/order/partnerStatusOndaparts?type=purchase&country=kr";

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
    // 토큰 설정 -> 해당 유저 company_id 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;

    setCurrentMonthName(await getCurrentMonthName());

    let URL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}`;
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    await isLengthCheckChangeAttributeColors(res.data.data);
    setPerPage(perPage);

    //견적 상황판 전체 매출액(매출총액 + 매출잔량
    const allSumURL =
      process.env.ONDA_API_URL + "/api/order/partner/AllSum/Ondaparts";
    let allBody = { company_id: orderInfoId };

    const allSumRes = await axios.post(allSumURL, allBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    setReleased(allSumRes.data.data.totalValue);
    setInReleased(allSumRes.data.data.supplyValue);
    setCancelled(allSumRes.data.data.vat);
  };

  // 컬럼 설정
  const columns = [
    {
      header: "순번",
      name: "data_num",
      width: 30,
      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },
      filter: "select",
    },
    {
      header: "주문번호",
      name: "od_id_o_od_id",
      className: "font12 text-center",
      width: 80,
      hidden: false,
      filter: "select",
    },

    {
      header: "부품번호",
      name: "partnumber",
      className: "font12 text-center",
      hidden: false,
      width: 150,
    },
    {
      header: "셀러 부품번호",
      name: "partnumber_seller",
      className: "font12 text-center",
      hidden: false,
      width: 150,
    },
    {
      header: "상태",
      name: "state_kr",
      hidden: false,
      minWidth: 130,
      align: "center",
    },
    {
      header: "제조사",
      name: "manufacturer",
      className: "font12 text-center",
      hidden: false,
      minWidth: 60,
    },
    {
      header: "공급자",
      name: "name",
      className: "font12 text-center",
      hidden: true,
      minWidth: 60,
    },
    {
      header: "요청수량",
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
      header: "주문수량",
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
      header: "견적가",
      name: "price",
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
      header: "공급가액",
      name: "order_sum",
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
      header: "통화",
      name: "price_currency",
      className: "font12 text-center",
      hidden: false,
      minWidth: 20,
    },
    {
      header: "제조년(D/C)",
      name: "dc",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "packaging",
      name: "packaging",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "납기(Lead Time)",
      name: "leadtime",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
    },
    {
      header: "출고일",
      name: "COMPLETE_DATE",
      className: "font12",
      hidden: false,
      width: 90,
    },
    {
      header: "매출마감일",
      name: "TAX_DATE",
      className: "font12",
      hidden: false,
      width: 90,
    },
    {
      header: "비고",
      name: "note",
      className: "font12",
      hidden: false,
      width: 200,
    },
  ];

  const handlePageChange = (page) => setPage(page);

  // radio box 클릭 이벤트
  const handleRadio = async (e) => {
    loadDataButtonStatus(e);
    // router 초기화

    // router.push
    router.push(
      `/order/purchase_admin?offset=${perPage}&page=${page}&type=${e}`
    );
    setPerPage(perPage);
    setCheckBox(e);
  };

  // select 박스 부풒번호 및 제조사 선택칸
  const onSelect = (e) => {
    setValue(e.target.value);
  };

  const onSelectDate = (e) => {
    setDate(e.target.value);
  };

  // 검색어 입력 검색
  const searchText = useCallback((e) => {
    setText(e.target.value);
  });

  // 부품 및 제조사 검색조회 조회 버튼
  const _handleSearch = async () => {
    loadPartnumberManufacturer();
    router.push(
      `/order/purchase_admin?offset=${perPage}&page=${page}&search=${value}&name=${text}`
    );
    setPage(1);
    setCheckBox("all");
    setValue(value);
    setText(text);
    setCloseExcel(0);
  };

  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  // 기간 검색 조회 버튼
  const _handleDate = async () => {
    let startOffset = new Date().getTimezoneOffset() * 60000;
    const startTempDate = new Date(startDate - startOffset);
    const startFormattedDate = startTempDate.toISOString().slice(0, 10);
    const endTempDate = new Date(endDate - startOffset);
    const endFormattedDate = endTempDate.toISOString().slice(0, 10);
    loadSerachData();
    router.push(
      `/order/purchase_admin?offset=${perPage}&page=${page}&type=${date}&start_date=${startFormattedDate}&end_date=${endFormattedDate}`
    );
    setPage(1);
    setCheckBox("all");
    setCloseExcel(1);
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

  const setStart = async (date) => {
    setStartDate(date);
  };

  const setEnd = async (date) => {
    setEndDate(date);
  };

  // 부품 및 제조사 검색시 동작하는 로직
  const loadPartnumberManufacturer = async () => {
    // 부품번호 및 제조사 값을 가져와야 한다.
    setCurrentState("first");
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;

    let searchURL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}&search=${value}&name=${text}`;
    const res = await axios.get(searchURL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    await isLengthCheckChangeAttributeColors(res.data.data);
    setTotal(res.data.data_length);
    return;
  };

  // 상태 조건 검색 상태 변경시 동작하는 로직
  const loadDataButtonStatus = async (e) => {
    setCurrentState("second");
    setCloseExcel(0);

    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;
    let URL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}&type=${e}&name=${text}&search=${value}`;
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    await isLengthCheckChangeAttributeColors(res.data.data);

    if (Math.ceil(res.data.data_length / perPage) < page) {
      setPage(1);
      return;
    }
    setPage(page);
    setTotal(res.data.data_length);
    const totalMoneyURL =
      process.env.ONDA_API_URL + "/api/order/partner/AllSum/Ondaparts";
    let totalBody = { company_id: orderInfoId };

    const totalRes = await axios.post(totalMoneyURL, totalBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    //매출총액,공급가액,부가세
    setReleased(totalRes.data.data.totalValue);
    setInReleased(totalRes.data.data.supplyValue);
    setCancelled(totalRes.data.data.vat);
  };

  // 기간 검색
  const loadSerachData = async () => {
    setCurrentState("third");
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;

    let startOffset = new Date().getTimezoneOffset() * 60000;
    const startTempDate = new Date(startDate - startOffset);
    const startFormattedDate = startTempDate.toISOString().slice(0, 10);
    const endTempDate = new Date(endDate - startOffset);
    const endFormattedDate = endTempDate.toISOString().slice(0, 10);
    // 기간(출고일 및 매출마감일) 검색했을 때
    let searchURL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}&type=${date}&start_date=${startFormattedDate}&end_date=${endFormattedDate}`;
    const res = await axios.get(searchURL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });
    await isLengthCheckChangeAttributeColors(res.data.data);

    //매출총액,공급가액,부가세
    const dateURL =
      process.env.ONDA_API_URL + "/api/order/partner/DateSum/Ondaparts";
    let body = {
      company_id: orderInfoId,
      type: date,
      start_date: startFormattedDate,
      end_date: endFormattedDate,
    };

    const dateURLtotal = await axios.post(dateURL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    setReleased(dateURLtotal.data.data.totalValue);
    setInReleased(dateURLtotal.data.data.supplyValue);
    setCancelled(dateURLtotal.data.data.vat);

    setTotal(res.data.data_length);
    return;
  };

  const loadDataFirst = async () => {
    // 토큰 설정 -> 해당 유저 company_id 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;

    let URL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}`;
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    setTotal(res.data.data_length);

    await isLengthCheckChangeAttributeColors(res.data.data);

    setPerPage(perPage);
  };

  useEffect(() => {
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
    // 기간 검색
    if (currentState === "third") {
      loadSerachData();
    }
    fetchData();
  }, [page, perPage]);

  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  // 수량이 있으면 색깔 변경해서 노출, 없으면 undefined 출력
  const isLengthCheckChangeAttributeColors = async (datas) => {
    if (datas === undefined || datas === null || typeof datas === "undefined") {
      setData("undefined");
      return;
    }
    // 검색조건에 맞는 데이터가 있을 때
    if (datas.length > 0) {
      setData(await changeAttributeColors(datas));
    }
    // 검색조건에 맞는 데이터가 없을 때
    if (datas.length === 0) {
      setData("undefined");
    }
  };

  if (data != "undefined") {
    return (
      <>
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>매출총액({currentMonthName})</Text>
              <Text>{released}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>공급가액({currentMonthName})</Text>
              <Text>{inReleased} </Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>부가세({currentMonthName})</Text>
              <Text>{cancelled}</Text>
            </div>
          </div>
          <div id="condition_container">
            <div className="search_wrap search_wrap_three">
              <div className="search_container">
                <Box className="search_container_box">
                  <Select width="120px" onChange={onSelect} value={value}>
                    <option value="partnumber">부품번호</option>
                    <option value="manufacturer">제조사</option>
                  </Select>
                  <Input
                    placeholder="부품번호,제조사"
                    onChange={searchText}
                    value={text}
                    onKeyPress={_handleEnter}
                  />
                  <button text="조회" onClick={_handleSearch}>
                    조회
                  </button>
                </Box>
              </div>
              <div className="radio_container quote_condition_radio_three">
                <RadioGroup
                  defaultValue="all"
                  onChange={handleRadio}
                  value={checkBox}
                >
                  <Radio value="all">전체</Radio>
                  <Radio value="shipped">출고완료</Radio>
                  <Radio value="confirmed">주문확정</Radio>
                  <Radio value="placed">주문미확정</Radio>
                </RadioGroup>
              </div>
              <div className="date_container">
                <Box className="date_container_box">
                  <Select width="120px" onChange={onSelectDate} value={date}>
                    <option value="complete_date">출고일</option>
                    <option value="tax_date">매출마감일</option>
                  </Select>
                  <DatePicker
                    dateFormat="yyyy-MM-dd"
                    className="order_view_cal"
                    selected={startDate}
                    onChange={(date) => setStart(date)}
                  />
                  <DatePicker
                    dateFormat="yyyy-MM-dd"
                    className="order_view_cal"
                    selected={endDate}
                    onChange={(date) => setEnd(date)}
                  />
                  <button text="조회" onClick={_handleDate}>
                    조회
                  </button>
                </Box>
              </div>
            </div>
            <div className="search_graph graph_three">
              <SimplePieChart
                chartData={chartData}
                onRefresh={fetchData}
                isLoading={isLoading}
                title="문의"
              />
            </div>
          </div>
        </div>
        <div className={style.order_btns} id="sale_status_btns">
          <div className={style.order_btns_left}>
            {" "}
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={_handleExcelDownloadCondition}
            >
              엑셀 다운로드 (상태조건)
            </Button>
            {closeExcel === 1 ? (
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={_handleExcelDownloadPeriod}
              >
                엑셀 다운로드 (기간검색)
              </Button>
            ) : (
              <Button type="button" className={style.order_btn_cant}>
                엑셀 다운로드 (기간검색)
              </Button>
            )}
          </div>
          <div className={style.order_btns_right}>
            <div></div>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={reLoadData}
            >
              갱신
            </Button>
            <div className="quote_view_cnt">
              <Select onChange={_handlePerPage} value={perPage}>
                <option value="10">10개</option>
                <option value="30">30개</option>
                <option value="50">50개</option>
                <option value="100">100개</option>
                <option value="200">200개</option>
                <option value="300">300개</option>
                <option value="500">500개</option>
              </Select>
            </div>
          </div>
        </div>
        <div className="mb-5 estimate-detail__body sales_mgnt_body">
          <div className={style.order_conditions_table}>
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
          message="처리중"
        />
      </>
    );
  } else {
    return (
      <>
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>매출총액({currentMonthName})</Text>
              <Text>{released}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>공급가액({currentMonthName})</Text>
              <Text>{inReleased} </Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>부가세({currentMonthName})</Text>
              <Text>{cancelled}</Text>
            </div>
          </div>

          <div id="condition_container">
            <div className="search_wrap search_wrap_three">
              <div className="search_container">
                <Box className="search_container_box">
                  <Select width="120px" onChange={onSelect} value={value}>
                    <option value="partnumber">부품번호</option>
                    <option value="manufacturer">제조사</option>
                  </Select>
                  <Input
                    placeholder="부품번호,제조사"
                    onChange={searchText}
                    value={text}
                    onKeyPress={_handleEnter}
                  />
                  <button text="조회" onClick={_handleSearch}>
                    조회
                  </button>
                </Box>
              </div>
              <div className="radio_container">
                <RadioGroup
                  defaultValue="all"
                  onChange={handleRadio}
                  value={checkBox}
                >
                  <Radio value="all">전체</Radio>
                  <Radio value="shipped">출고완료</Radio>
                  <Radio value="confirmed">주문확정</Radio>
                  <Radio value="placed">주문미확정</Radio>
                </RadioGroup>
              </div>
              <div className="date_container">
                <Box className="date_container_box">
                  <Select width="120px" onChange={onSelectDate} value={date}>
                    <option value="complete_date">출고일</option>
                    <option value="tax_date">매출마감일</option>
                  </Select>
                  <DatePicker
                    dateFormat="yyyy-MM-dd"
                    className="order_view_cal"
                    selected={startDate}
                    onChange={(date) => setStart(date)}
                  />
                  <DatePicker
                    dateFormat="yyyy-MM-dd"
                    className="order_view_cal"
                    selected={endDate}
                    onChange={(date) => setEnd(date)}
                  />
                  <button text="조회" onClick={_handleDate}>
                    조회
                  </button>
                </Box>
              </div>
            </div>
            <div className="search_graph graph_three">
              <SimplePieChart
                chartData={chartData}
                onRefresh={fetchData}
                isLoading={isLoading}
                title="문의"
              />
            </div>
          </div>
        </div>
        <div className={style.order_btns}>
          <div className={style.order_btns_left}>
            {" "}
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={_handleExcelDownloadCondition}
            >
              엑셀 다운로드 (상태조건)
            </Button>
            {closeExcel === 1 ? (
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={_handleExcelDownloadPeriod}
              >
                엑셀 다운로드 (기간검색)
              </Button>
            ) : (
              <Button type="button" className={style.order_btn_cant}>
                엑셀 다운로드 (기간검색)
              </Button>
            )}
          </div>
          <div className={style.order_btns_right}>
            <div></div>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={reLoadData}
            >
              갱신
            </Button>
            <div className="quote_view_cnt">
              <Select onChange={_handlePerPage} value={perPage}>
                <option value="10">10개</option>
                <option value="30">30개</option>
                <option value="50">50개</option>
                <option value="100">100개</option>
                <option value="200">200개</option>
                <option value="300">300개</option>
                <option value="500">500개</option>
              </Select>
            </div>
          </div>
        </div>
        <div className="mb-5 estimate-detail__body sales_mgnt_body">
          <Box
            style={{
              zIndex: "1",
            }}
          >
            <Grid
              ref={ref}
              columns={columns}
              columnOptions={{ resizable: true }}
              rowHeaders={[{ type: "checkbox", checked: false }]}
            />
          </Box>
        </div>
        <ProgressModal
          isOpen={isProgressOpen}
          onClose={() => setProgressOpen(false)}
          progressValue={progressValue}
          message="처리중"
        />
      </>
    );
  }
}
