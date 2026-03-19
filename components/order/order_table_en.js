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
import Swal from "sweetalert2";
import { useRouter } from "next/router";
import style from "../../styles/Home.module.css";
import Btn from "../common/btn";
import Pagination from "react-js-pagination";
import "tui-grid/dist/tui-grid.min.css";
import "axios-progress-bar/dist/nprogress.css";
import SimplePieChart from "../chart/simplepiechart";
import { useNotification } from "../../provider/notificationContext";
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
  const word = window.location.search.split("&type=");
  let e = word[1];
  const token = await GetCookie("ondaPcToken");
  const tokenInfo = await decodeToken(token);
  const orderInfoId = tokenInfo.payload.company_id;
  const fileName = "ondaparts_purchase.xlsx";

  if (e === "placed") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/orderEnglish/ondaparts?companyId=${orderInfoId}&type=placed`;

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

  if (e === "confirmed") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/orderEnglish/ondaparts?companyId=${orderInfoId}&type=confirmed`;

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

  if (e === undefined || e === "placed,confirmed") {
    let reqUrl =
      process.env.ONDA_API_URL +
      `/api/excel/download/partner/orderEnglish/ondaparts?companyId=${orderInfoId}&type=placed,confirmed`;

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

// 견적서 tui grid
export default function OrderAdminGrid() {
  const ref = useRef();
  useTuiGridThemeWhite();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(null);
  const [data, setData] = useState();

  const [confirmed, setConfirmed] = useState("");
  const [ongoing, setOngoing] = useState("");

  const [text, setText] = useState("");

  const [value, setValue] = useState("partnumber");

  const [checkBox, setCheckBox] = useState("placed,confirmed");
  const router = useRouter();
  // 부품번호 제조사 선태하면 변경되는 값
  const [currentState, setCurrentState] = useState("all");
  const [currentMonthName, setCurrentMonthName] = useState("");
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const { fetchNotiCount } = useNotification();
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
        "/api/order/partnerStatusOndaparts?type=order&country=en";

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
    const orderInfoId = tokenInfo.payload.company_id;

    setCurrentMonthName(await getCurrentMonthName());

    let URL =
      process.env.ONDA_API_URL +
      "/api/order/partner/ondaparts/" +
      `${orderInfoId}?offset=${perPage}&page=${page}&type=placed,confirmed`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });
    const word = window.location.search.split("&type=");
    let e = word[1];

    await isLengthCheckChangeAttributeColors(res.data.data);
    setPerPage(perPage);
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

  const sumData = async () => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;
    //견적 상황판 완료 및 미완료 금액 설정
    const orderMoneyURL =
      process.env.ONDA_API_URL + "/api/order/partner/sum/ondaparts";
    let body = { company_id: orderInfoId };
    const orderRes = await axios.post(orderMoneyURL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    setConfirmed(orderRes.data.data.completeSum);
    setOngoing(orderRes.data.data.onGoingSum);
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
      `${orderInfoId}?offset=${perPage}&page=${page}&search=${value}&name=${text}&type=placed,confirmed`;
    const res = await axios.get(searchURL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer` + token,
      },
    });
    await isLengthCheckChangeAttributeColors(res.data.data);

    setTotal(res.data.data_length);
  };

  // 상태 조건 검색 상태 변경시 동작하는 로직
  const loadDataButtonStatus = async (e) => {
    setCurrentState("second");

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

    // 데이터가 있을 때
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
      filter: "select",
    },
    {
      header: "Quote No",
      name: "od_id_o_od_id",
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
      width: 150,
    },
    {
      header: "Seller Part Number",
      name: "partnumber_seller",
      className: "font12 text-center",
      hidden: false,
      width: 150,
    },
    {
      header: "Status",
      name: "state_en",
      hidden: false,
      minWidth: 130,
      align: "center",
    },
    {
      header: "MFR",
      name: "manufacturer",
      className: "font12 text-center",
      hidden: false,
      minWidth: 60,
    },
    {
      header: "Supplier",
      name: "name",
      className: "font12 text-center",
      hidden: true,
      minWidth: 60,
    },
    {
      header: "Request Q'ty",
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
      header: "Quote Q'ty",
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
      header: "Quote U/Price",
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
      header: "Amount",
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
      header: "Currency",
      name: "price_currency",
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

  // 주문확정하기
  const confirmOrder = async () => {
    try {
      let rows = ref.current.getInstance().getCheckedRows();

      if (rows.length === 0) {
        Swal.fire("Please select a part number.");
        return;
      }

      let body = { orderLists: [] };
      for (const row of rows) {
        body.orderLists.push({
          od_id: row.od_id,
          od_status: "confirmed",
        });
      }

      // 주문확정 한 번 더 클릭시, block confirmed validation
      let confirmedRows = rows.map(function (datum) {
        return datum.od_status;
      });

      function filterConfirmedStats(element) {
        if (element === "confirmed") {
          return true;
        }
      }

      const findConfirmed = confirmedRows.filter(filterConfirmedStats);
      if (findConfirmed.length > 0) {
        Swal.fire("The order has already been confirmed.");
        return;
      }

      let URL = process.env.ONDA_API_URL + "/api/order/partner/changeStatus";

      const res = await axios.post(URL, body, {
        headers: {
          "content-type": "application/json",
        },
      });

      if (res.data.status === 200) {
        Swal.fire("The order has been confirmed.").then((result) => {
          if (result.isConfirmed) {
            location.reload();
          }
        });
      } else {
        Swal.fire(res.data.msg);
      }
    } catch (e) {
      console.log("err " + e);
    }
  };

  const handlePageChange = (page) => setPage(page);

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
    } catch (e) {
      console.log("err " + e);
    }
  };

  // radio box 클릭 이벤트
  const handleRadio = async (e) => {
    loadDataButtonStatus(e);
    router.push(
      `/en/order/order_admin_en?offset=${perPage}&Page=${page}&type=${e}`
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
      `/en/order/order_admin_en?offset=${perPage}&Page=${page}&search=${value}&name=${text}`
    );
    setPage(1);
  };

  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSearch();
    }
  };

  useEffect(() => {
    if (!router.isReady) return;

    const part = router.query.partnumber?.toString(); // 쿼리에서 부품번호 읽기
    // 상태가 있는 경우
    const state = router.query.state?.toString();

    const loadInitialData = async () => {
      const token = await GetCookie("ondaPcToken");
      const tokenInfo = await decodeToken(token);
      const orderInfoId = tokenInfo.payload.company_id;

      if (part) {
        // 🔥 partnumber가 있을 때
        setText(part);
        setCurrentState("first"); // 검색 상태
        setPage(1);

        const searchURL = `${process.env.ONDA_API_URL}/api/order/partner/ondaparts/${orderInfoId}?offset=${perPage}&page=1&search=${value}&name=${part}&type=placed,confirmed`;

        const res = await axios.get(searchURL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        await isLengthCheckChangeAttributeColors(res.data.data);
        setTotal(res.data.data_length);
      } else if (state) {
        await loadDataButtonStatus(state);
        setCheckBox(state);
      } else {
        // 기존 currentState 로직 유지
        if (currentState === "all") await loadData();
        if (currentState === "first") await loadPartnumberManufacturer();
        if (currentState === "second") {
          const word = window.location.search.split("&type=");
          let e = word[1];
          await loadDataButtonStatus(e);
        }
      }

      await fetchData();
      await sumData();
    };

    sendReadUrl();
    loadInitialData();
  }, [router.isReady, page, perPage]);

  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
  };

  // 수량이 있으면 색깔 변경해서 노출, 없으면 undefined 출력
  const isLengthCheckChangeAttributeColors = async (datas) => {
    // 검색조건에 맞는 데이터가 없을 때
    if (datas === undefined || datas === null || typeof datas === "undefined") {
      setData("undefined");
      return;
    }
    // 검색조건에 맞는 데이터가 있을 때
    if (datas.length > 0) {
      setData(await changeAttributeColors(datas));
      return;
    }
    // 검색조건에 맞는 데이터가 없을 때
    if (datas.length === 0) {
      setData("undefined");
      return;
    }
  };

  if (data !== "undefined") {
    return (
      <>
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>Confirmed Amount({currentMonthName})</Text>
              <Text>{confirmed}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>Unconfirmed Amount({currentMonthName})</Text>
              <Text> {ongoing}</Text>
            </div>
          </div>
        </div>
        <div id="condition_container">
          <div className="search_wrap search_wrap_two ">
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
                <button text="조회" onClick={_handleSearch}>
                  Search{" "}
                </button>
              </Box>
            </div>
            <div className="radio_container">
              <RadioGroup
                defaultValue="all"
                onChange={handleRadio}
                value={checkBox}
              >
                <Radio value="placed,confirmed">All</Radio>
                <Radio value="confirmed">Confirmed</Radio>
                <Radio value="placed">Unconfirmed</Radio>
              </RadioGroup>
            </div>
          </div>
          <div className="search_graph">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title="Total"
            />
          </div>
        </div>
        <div className="mb-5 estimate-detail__body">
          <div className={style.order_btns}>
            <div
              className={style.estimate_detail_left}
              style={{
                position: "relative",
                float: "left",
                display: "flex",
              }}
            >
              {" "}
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={_handleExcelDownloadCondition}
              >
                Excel Download(Status)
              </Button>
            </div>
            <div className={style.order_btns_right}>
              <div></div>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={confirmOrder}
              >
                Confirm
              </Button>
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
        ;
      </>
    );
  } else {
    return (
      <>
        <div className={style.search_area_menu}>
          <div className={style.search_business_box}>
            <div className={style.search_business_indicator_box}>
              <Text>Confirmed Amount({currentMonthName})</Text>
              <Text>{confirmed}</Text>
            </div>
            <div className={style.search_business_indicator_box}>
              <Text>Unconfirmed Amount({currentMonthName})</Text>
              <Text> {ongoing}</Text>
            </div>
          </div>
          <div id="condition_container">
            <div className="search_wrap search_wrap_two ">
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
                  <button text="조회" onClick={_handleSearch}>
                    Search{" "}
                  </button>
                </Box>
              </div>
              <div className="radio_container">
                <RadioGroup
                  defaultValue="all"
                  onChange={handleRadio}
                  value={checkBox}
                >
                  <Radio value="placed,confirmed">All</Radio>
                  <Radio value="confirmed">Confirmed</Radio>
                  <Radio value="placed">Unconfirmed</Radio>
                </RadioGroup>
              </div>
            </div>
            <div className="search_graph">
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
          <div className={style.order_btns}>
            <div
              className={style.estimate_detail_left}
              style={{
                position: "relative",
                float: "left",
                display: "flex",
              }}
            >
              {" "}
              <Button type="button" className={style.order_btn_cant}>
                Excel Download(Status)
              </Button>
            </div>
            <div className={style.order_btns_right}>
              <div></div>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={reLoadData}
              >
                Refresh
              </Button>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={confirmOrder}
              >
                Confirm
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
          <Grid
            ref={ref}
            columns={columns}
            columnOptions={{ resizable: true }}
            rowHeaders={[{ type: "checkbox", checked: false }]}
          />{" "}
        </div>
        <ProgressModal
          isOpen={isProgressOpen}
          onClose={() => setProgressOpen(false)}
          progressValue={progressValue}
          message="Processing"
        />
        ;
      </>
    );
  }
}
