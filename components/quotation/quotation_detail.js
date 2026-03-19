import React, { useState, useRef, useEffect, useCallback } from "react";
import ReactDOM from "react-dom";
import {
  Button,
  Select,
  Box,
  Text,
  RadioGroup,
  Radio,
  Input,
} from "@chakra-ui/react";
import Btn from "../common/btn";
import Grid from "@toast-ui/react-grid";
import TuiGrid from "tui-grid";
import style from "../../styles/Home.module.css";
import { GetCookie } from "../../provider/common";
import { decodeToken } from "../../provider/auth";
import { loadProgressBar } from "axios-progress-bar";

import Pagination from "react-js-pagination";

import "tui-grid/dist/tui-grid.min.css";
import "axios-progress-bar/dist/nprogress.css";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import SimplePieChart from "../chart/simplepiechart";
import { useNotification } from "../../provider/notificationContext";
import ProgressModal from "../common/ProgressModal";
import useTuiGridThemeWhite from "../../hooks/useTuiGridThemeWhite";
import { useGridKeyboardInput } from "../../hooks/useGridKeyboardInput";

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
        let val = props.value.toString();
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

export async function downloadExcel(workbook) {
  // 엑셀 다운로드
  workbook.xlsx
    .writeBuffer()
    .then((data) => {
      let blob = new Blob([data], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      });
      let anchor = document.createElement("a");
      let url = URL.createObjectURL(blob);
      anchor.href = url;
      anchor.download = "Ondaparts_Quotation" + ".xlsx";
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
    })
    .catch((err) => console.log(err));
}

const uploadFile = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  const url = process.env.ONDA_API_URL + "/api/excel/upload/partner/quotation";
  const option = {
    method: "POST",
    mode: "no-cors",
    header: {
      "Content-Type": "multipart/form-data",
    },
    body: formData,
  };

  fetch(url, option).then((response) => Swal.fire("업로드 완료입니다."));
  //갱신 업로드 후 갱신
  location.reload();
};

// 견적서 tui grid
export default function EstimateGrid() {
  const ref = useRef();
  useTuiGridThemeWhite();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(1);
  const [data, setData] = useState();
  const [type, setType] = useState("requiresAttention");
  const [checkBox, setCheckBox] = useState("requiresAttention");
  // 부품 및 제조사
  const [value, setValue] = useState("partnumber");
  const [text, setText] = useState("");
  const hiddenFileInput = useRef(null);
  const router = useRouter();
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isFirstLoadWithKeyword, setIsFirstLoadWithKeyword] = useState(true);
  const { fetchNotiCount } = useNotification();
  // 프로그레스바 정의
  const [isProgressOpen, setProgressOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(0);

  const editableColumns = [
    "stock",
    "price",
    "price_currency",
    "dc",
    "packaging",
    "leadtime",
    "note",
    "partnumber_seller",
  ];
  // 커스텀 훅 사용 (기존의 긴 useEffect 코드 대체)
  useGridKeyboardInput(ref, editableColumns);
  const fetchData = async () => {
    setIsLoading(true);

    try {
      const token = await GetCookie("ondaPcToken");
      // API 호출 예시
      const URL =
        process.env.ONDA_API_URL +
        "/api/quotation/quotationReplyStatusOndaparts?type=reply&country=kr";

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

  // Excel Down(All)
  const downloadFile = async () => {
    // 토큰 설정 -> 해당 유저 it_maker 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const mbid = Number(tokenInfo.payload.company_id);

    const reqUrl =
      process.env.ONDA_API_URL +
      "/api/excel/download/partner/quotationOndaparts?company_id=" +
      mbid +
      "&type=" +
      type;
    const fileName = "ondaparts_quotation.xlsx";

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
  };

  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

  const handleChange = (event) => {
    const [file] = [event.target.files[0]];
    uploadFile(file);

    hiddenFileInput.current.value = "";
  };

  // 데이터 로드
  const loadData = async () => {
    // 토큰 설정 -> 해당 유저 it_maker 값 필요
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;
    // offset 값 추출 로직
    const offsetData = window.location.search
      .split("offset=")[1]
      ?.split("&")[0];
    // offset 값이 없을 경우 perPage 사용
    const offset = offsetData === undefined ? perPage : offsetData;

    // 온다파츠 견적 회신 리스트(총 데이터)
    const URL = await getUrl(quotationInfoId, offset);

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });

    if (res.data.data_length === "0") {
      setData([]); // 빈 배열로 초기화
    } else {
      setTotal(res.data.data_length);
      setPerPage(Number(offset));
      setData(res.data.data);
    }
    // 그래프 데이터 호출
    await fetchData();
  };

  const loadDataWithKeyword = async (keyword) => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;

    const URL =
      process.env.ONDA_API_URL +
      `/api/quotation/quotationReplyOndaparts/${quotationInfoId}?offset=${perPage}&page=1&type=${type}&search=${value}&name=${keyword}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    setText(keyword); // 여기에 넣어도 이제 무방
    setData(res.data.data);
    setTotal(res.data.data_length);

    // 그래프 데이터 호출
    await fetchData();
  };

  const loadDataWithState = async (state) => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.company_id;

    const URL =
      process.env.ONDA_API_URL +
      `/api/quotation/quotationReplyOndaparts/${quotationInfoId}?offset=${perPage}&page=1&type=${state}&search=${value}&name=${text}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    setType(state); // 여기에 넣어도 이제 무방
    setCheckBox(state);
    if (res.data.data_length === "0") {
      setData([]); // 빈 배열로 초기화
    } else {
      setData(res.data.data);
    }
    setTotal(res.data.data_length);

    // 그래프 데이터 호출
    await fetchData();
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

  const getUrl = async (quotationInfoId, offset) => {
    const URL =
      process.env.ONDA_API_URL +
      "/api/quotation/quotationReplyOndaparts/" +
      `${quotationInfoId}?offset=${offset}&page=${page}&type=${type}&search=${value}&name=${text}`;
    return URL;
  };

  // 엑셀 다운로드 부분
  const downloadFilePart = async () => {
    const ExcelJS = require("exceljs");
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet();
    const checkedRows = ref.current.getInstance().getCheckedRows();
    const columnArr = ["A", "B", "C", "D", "E", "F", "G", "H"];

    if (checkedRows == 0) {
      Swal.fire("견적번호를 선택해 주세요.");
      // Swal.fire("견적번호를 선택해 주세요.");
      return;
    }

    let jsonData = [];
    for (let row of checkedRows) {
      let arr = [];
      arr.push(row["rply_id"]);
      arr.push(row["partnumber"]);
      arr.push(row["partnumber_seller"]);
      arr.push(row["state_kr"]);
      arr.push(row["manufacturer"]);
      arr.push(row["quantity"]);
      arr.push(row["stock"]);

      arr.push(row["price"]);
      arr.push(row["quotation_sum"]);
      arr.push(row["price_currency"]);
      arr.push(row["dc"]);
      arr.push(row["packaging"]);
      arr.push(row["leadtime"]);
      arr.push(row["note"]);

      jsonData.push(arr);
    }

    worksheet.properties.outlineLevelCol = 2;
    worksheet.properties.defaultRowHeight = 15;

    // css
    worksheet.getColumn(1).width = 30;
    worksheet.getColumn(2).width = 30;
    worksheet.getColumn(3).width = 30;
    worksheet.getColumn(4).width = 30;
    worksheet.getColumn(5).width = 30;
    worksheet.getColumn(6).width = 30;
    worksheet.getColumn(7).width = 30;
    worksheet.getColumn(8).width = 30;
    worksheet.getColumn(9).width = 30;
    worksheet.getColumn(10).width = 30;
    worksheet.getColumn(11).width = 30;
    worksheet.getColumn(12).width = 30;
    worksheet.getColumn(13).width = 30;
    worksheet.getColumn(14).width = 30;

    worksheet.addTable({
      name: "MyTable",
      ref: "A1",
      style: {
        theme: "TableStyleMedium2",
      },

      columns: [
        { name: "견적번호" },
        { name: "부품번호" },
        { name: "셀러 부품번호" },
        { name: "상태" },
        { name: "제조사" },
        { name: "요청수량" },
        { name: "견적수량" },
        { name: "견적가" },
        { name: "공급가액" },
        { name: "통화" },
        { name: "제조일(D/C)" },
        { name: "Package/Case" },
        { name: "납기(Lead Time)" },
        { name: "비고" },
      ],

      rows: [...jsonData],
    });

    await downloadExcel(workbook);
  };

  // 온다 마스터로 견적 회신하기
  const replyQuotationMaster = async () => {
    try {
      const checkedRows = ref.current.getInstance().getCheckedRows();
      // validation (checkedRows 0개 막기)
      if (checkedRows.length == 0) {
        Swal.fire("견적번호를 선택해주세요");
        return;
      }

      const token = await GetCookie("ondaPcToken");
      const tokenInfo = await decodeToken(token);
      const companyId = tokenInfo.payload.company_id;

      let body = { quotationsLists: [], company_id: companyId };
      // validation (견적가 0 혹은 미입력일 경우 막기)
      for (const row of checkedRows) {
        if (row.stock == 0) {
          Swal.fire("견적수량이 0 혹은 미입력일 경우 회신할 수 없습니다.");
          return;
        }

        if (row.price == 0) {
          Swal.fire("견적가는 0 혹은 미입력일 경우 회신할 수 없습니다.");
          return;
        }

        if (row.dc === null) {
          Swal.fire("제조년(D/C)을 입력해주세요. 예시(23+)");
          return;
        }

        if (row.packaging === null) {
          Swal.fire("Packaging 입력해주세요.");
          return;
        }

        if (row.leadtime === null) {
          Swal.fire("납기를 입력해 주세요. 예시(3WKS)");
          return;
        }

        body.quotationsLists.push({
          rply_id: row.rply_id,
          quantity: row.quantity,
          price: row.price,
          price_currency: row.price_currency,
          manufacturer: row.manufacturer,
          partnumber: row.partnumber,
          partnumber_seller: row.partnumber_seller,
          dc: row.dc,
          packaging: row.packaging,
          leadtime: row.leadtime,
          es_state:
            row.es_state === "incomplete" ? "replytomasterpanda" : "rereply",
          q_dtl_id: row.q_dtl_id,
          stock: row.stock,
          note: row.note,
        });
      }

      let replyURL = process.env.ONDA_API_URL + "/api/quotation/partner";

      const res = await axios.post(replyURL, body, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status === 200) {
        Swal.fire("견적 회신이 완료되었습니다.").then((result) => {
          if (result.isConfirmed) {
            location.reload();
          }
        });
      } else {
        Swal.fire("견적 회신에 실패하였습니다.");
      }
    } catch (e) {
      console.log(e);
    }
  };

  // 온다 마스터로 견적 회신하기전에 저장
  const saveAsTemp = async () => {
    try {
      const checkedRows = ref.current.getInstance().getCheckedRows();
      // validation (checkedRows 0개 막기)
      if (checkedRows.length == 0) {
        Swal.fire("견적번호를 선택해주세요");
        return;
      }

      let body = { quotationsLists: [] };

      for (const row of checkedRows) {
        body.quotationsLists.push({
          rply_id: row.rply_id,
          quantity: row.quantity,
          price: row.price,
          price_currency: row.price_currency,
          manufacturer: row.manufacturer,
          partnumber: row.partnumber,
          partnumber_seller: row.partnumber_seller,
          dc: row.dc,
          packaging: row.packaging,
          leadtime: row.leadtime,
          stock: row.stock,
          es_state: row.es_state,
          note: row.note,
        });
      }

      let replyURL = process.env.ONDA_API_URL + "/api/quotation/saveastemp";

      const res = await axios.post(replyURL, body, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status === 200) {
        Swal.fire("저장이 완료되었습니다.").then((result) => {
          if (result.isConfirmed) {
            location.reload();
          }
        });
      } else {
        Swal.fire("저장이 실패하였습니다.");
      }
    } catch (e) {
      console.log(e);
    }
  };
  // 온다 파츠 견적 삭제
  const deleteQuotataion = async () => {
    try {
      const checkedRows = ref.current.getInstance().getCheckedRows();
      // validation (checkedRows 0개 막기)
      if (checkedRows.length == 0) {
        Swal.fire("견적번호를 선택해주세요");
        return;
      }

      let body = { quotationsLists: [] };

      for (const row of checkedRows) {
        body.quotationsLists.push({
          rply_id: row.rply_id,
        });
      }

      let replyURL = process.env.ONDA_API_URL + "/api/quotation/delete";

      Swal.fire({
        title: "정말 삭제하시겠습니까?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "OK",
      }).then(async (result) => {
        if (result.isConfirmed) {
          const res = await axios.post(replyURL, body, {
            headers: {
              "content-type": "application/json",
              Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
            },
          });

          if (res.data.status === 200) {
            Swal.fire("삭제가 성공하였습니다.").then((result) => {
              if (result.isConfirmed) {
                location.reload();
              }
            });
          } else {
            Swal.fire("삭제가 실패하였습니다.");
          }
        }
      });
    } catch (e) {
      console.log(e);
    }
  };

  // 컬럼 설정
  const columns = [
    {
      header: "순번",
      name: "",
      width: 30,
      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },
      filter: "select",
    },
    {
      header: "견적번호",
      name: "rply_id",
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
      minWidth: 150,
    },
    {
      header: "셀러 부품번호",
      name: "partnumber_seller",
      className: "font12 text-center",
      editor: "text",
      hidden: false,
      minWidth: 150,
    },
    {
      header: "상태",
      name: "state_kr",
      className: "font12 text-center",
      width: 80,
      hidden: false,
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
      width: 70,
    },
    {
      header: "요청수량",
      name: "quantity",
      className: "font12 text-center",
      width: 90,
    },
    {
      header: "견적수량",
      name: "stock",
      className: "font12 text-center",
      editor: "text",
      renderer: {
        options: {
          type: "number",
        },
      },
      width: 90,
    },
    {
      header: "견적가",
      name: "price",
      className: "font12 text-center",
      editor: "text",

      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 120,
    },
    {
      header: "공급가액",
      name: "quotation_sum",
      className: "font12 text-center",
      hidden: false,
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 100,
    },
    {
      header: "통화",
      name: "price_currency",
      className: "font12 text-center",
      editor: {
        type: "select",
        options: {
          listItems: [
            { text: "KRW", value: "KRW" },
            { text: "USD", value: "USD" },
          ],
        },
      },
      hidden: false,
      minWidth: 70,
    },
    {
      header: "제조일(D/C)",
      name: "dc",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
      editor: "text",
    },
    {
      header: "Package/Case",
      name: "packaging",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
      editor: "text",
    },
    {
      header: "납기(Lead Time)",
      name: "leadtime",
      className: "font12 text-center",
      hidden: false,
      minWidth: 70,
      editor: "text",
    },
    {
      header: "등록일",
      name: "CREATE_DATE",
      className: "font12",
      hidden: false,
      width: 90,
      filter: "select",
    },
    {
      header: "비고",
      name: "note",
      className: "font12",
      editor: "text",
      hidden: false,
      width: 200,
    },
  ];

  const handlePageChange = (page) => setPage(page);

  const handleRadio = async (e) => {
    setPage(1);
    // 체크 박스 변경
    setCheckBox(e);
    // 타입 변경
    setType(e);
  };

  const OnGrid_DblClick = (ev) => {
    try {
      ref.current.getInstance().check(ev.rowKey);
    } catch (e) {
      console.log("err " + e);
    }
  };
  const OnGrid_AfterChange = (ev) => {
    try {
      if (ev.changes) ref.current.getInstance().check(ev.changes[0].rowKey);
    } catch (e) {
      console.log("err " + e);
    }
  };

  const reLoadData = async (e) => {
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
            loadData(e);
            return 100;
          }
          return prev + 5;
        });
      }, 10);
    } catch (e) {
      console.log("err " + e);
    }
  };
  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    router.push(`/quotation/quotation_reply_list?offset=${e.target.value}`);
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  //부품 및 제조사 칸 선택

  // select 박스 부풒번호 및 제조사 선택칸
  const onSelect = (e) => {
    setValue(e.target.value);
  };

  // 검색어 입력 검색
  const searchText = useCallback((e) => {
    setText(e.target.value);
  });

  //엔터 입력했을때 조회 버튼
  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  // 조회 버튼 클릭 시 이벤트
  const _handleSearch = async () => {
    router.push(
      `/quotation/quotation_reply_list?offset=${perPage}&page=${page}&search=${value}&name=${text}`
    );
    setPage(1);
    // [TODO] value 와 text 변경하고 조회 버튼을 누르면 loadData를 호출해야 한다.어떻게?
    loadData();
  };

  useEffect(() => {
    if (!router.isReady) return;

    // 이벤트 바인딩은 항상 필요
    const gridInstance = ref.current?.getInstance();
    if (gridInstance) {
      gridInstance.on("dblclick", (ev) => OnGrid_DblClick(ev));
      gridInstance.on("afterChange", (ev) => OnGrid_AfterChange(ev));
    }

    // 검색어가 있는 경우
    const part = router.query.partnumber?.toString();
    // 상태가 있는 경우
    const state = router.query.state?.toString();
    if (part && isFirstLoadWithKeyword) {
      setPage(1);
      setCheckBox("requiresAttention");
      setType("requiresAttention");
      loadDataWithKeyword(part);
      setIsFirstLoadWithKeyword(false); // ✅ 이후엔 다시 타지 않음
    } else if (state && isFirstLoadWithKeyword) {
      setPage(1);
      setCheckBox(state);
      setType(state);
      loadDataWithState(state);
      setIsFirstLoadWithKeyword(false); // ✅ 이후엔 다시 타지 않음
    } else {
      loadData();
    }

    sendReadUrl();
  }, [router.isReady, page, type, perPage]);

  return (
    <>
      <div className="mb-5 estimate-detail__body quotation_reply_detail">
        <div id="condition_container">
          <div className="search_wrap">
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
                {" "}
                <Radio value="requiresAttention">전체</Radio>
                <Radio value="incomplete">견적요청</Radio>
                <Radio value="requotation">재요청</Radio>
              </RadioGroup>
            </div>
          </div>
          <div className="search_graph">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title="문의"
            />
          </div>
        </div>
        <div className={style.quotation_reply_btns}>
          <div className={style.quotation_reply_btns_left}>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={downloadFile}
            >
              엑셀 다운로드(상태조건)
            </Button>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={downloadFilePart}
            >
              엑셀 다운로드(선택)
            </Button>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={handleClick}
            >
              엑셀 업로드
            </Button>
            <input
              type="file"
              accept=".xlsx, .xls"
              ref={hiddenFileInput}
              onChange={handleChange}
              style={{ display: "none" }}
            />
          </div>
          <div className={style.quotation_reply_btns_right}>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={replyQuotationMaster}
            >
              견적회신하기
            </Button>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={saveAsTemp}
            >
              저장
            </Button>
            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={deleteQuotataion}
            >
              삭제
            </Button>

            <Button
              type="button"
              className={style.estimate_list_detail_btn}
              onClick={reLoadData}
            >
              갱신
            </Button>
            <div className="quote_view_cnt quotation_reply_cnt">
              <Select onChange={_handlePerPage} value={perPage}>
                <option value="10">10개 보기</option>
                <option value="30">30개 보기</option>
                <option value="50">50개 보기</option>
                <option value="100">100개 보기</option>
                <option value="200">200개 보기</option>
                <option value="300">300개 보기</option>
                <option value="500">500개 보기</option>
              </Select>
            </div>
          </div>
        </div>

        <Box width="100%" className="quotation_reply_grid">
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
        message="처리중"
      />
    </>
  );
}
