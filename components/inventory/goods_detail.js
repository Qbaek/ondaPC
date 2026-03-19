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
import {
  GetCookie,
  changeAttributeColors,
  getCurrentMonthName,
} from "../../provider/common";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";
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
import { useGridKeyboardInput } from "../../hooks/useGridKeyboardInput";

// 전역변수
const axios = require("axios").default;
// Toast-ui에서 사용하는 Grid css
TuiGrid.applyTheme("default", {
  grid: {
    border: "#ccc",
    text: "#333",
  },
  cell: {
    header: {
      background: "#5499C7",
      text: "#fff",
    },
    rowHeader: {
      background: "#fff",
    },
    normal: {
      background: "#f6f6f6",
      showVerticalBorder: true,
      showHorizontalBorder: true,
    },
    disabled: {
      background: "#fff",
      text: "#7a7a7a",
    },
  },
});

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
export default function InventoryGoodsDetailGrid(props) {
  const ref = useRef();
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState(null);
  const [data, setData] = useState();
  const [value, setValue] = useState("");
  const [keyword, setKeyword] = useState("");
  const [byName, setByName] = useState("it_name");
  const [bySort, setBySort] = useState("DESC");
  const [manufacturer, setManufacturer] = useState("");
  const [type, setType] = useState("it_name");

  const router = useRouter();
  const lang = detectLanguage(router);
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [checkBox, setCheckBox] = useState(2);
  // 편집 가능한 컬럼 정의
  const editableColumns = [
    "it_name",
    "it_brand",
    "it_stock_qty",
    "it_buy_min_qty",
    "it_buy_max_qty",
    "dc",
    "it_price_usd",
    "leadtime",
    "it_is_visual",
  ];

  // 커스텀 훅 사용 (기존의 긴 useEffect 코드 대체)
  useGridKeyboardInput(ref, editableColumns);
  const fetchData = async () => {
    setIsLoading(true);

    try {
      const token = await GetCookie("ondaPcToken");
      const country = lang === "en" ? "en" : "kr";
      // API 호출 예시
      const URL =
        process.env.ONDA_API_URL +
        "/api/marketplace/buyerStatus/ondaparts?country=" +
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
    let URL =
      process.env.ONDA_API_URL +
      "/api/marketplace/buyer/ondaparts?page=" +
      page +
      "&offset=" +
      perPage +
      "&keyword=" +
      keyword +
      "&keywordType=" +
      type +
      "&it_is_visual=" +
      checkBox;
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    setData(res.data.data);
    setPerPage(perPage);
    setTotal(res.data.data_length);
  };

  // 영문 변수 선언
  const data_num = getTranslation(lang, "no");
  const it_name = getTranslation(lang, "partnumber");
  const brand = getTranslation(lang, "marketplaceManufcaturer");
  const quantity = getTranslation(lang, "quantity");
  const moq = getTranslation(lang, "inventoryMoq");
  const multiple = getTranslation(lang, "inventoryMultiple");
  const visible = getTranslation(lang, "inventoryVisible");
  const priceusd = getTranslation(lang, "inventoryPriceUsd");

  // 컬럼 설정
  const columns = [
    {
      header: data_num,
      name: "data_num",
      width: 30,
      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },
    },
    {
      header: "it_id",
      name: "it_id",
      className: "font12 text-center",
      width: 80,
      hidden: true,
      filter: "select",
    },
    {
      header: "it_maker",
      name: "it_maker",
      className: "font12 text-center",
      width: 80,
      hidden: true,
      filter: "select",
    },

    {
      header: it_name,
      name: "it_name",
      className: "font12 text-center",
      hidden: false,
      width: 300,
      editor: "text",
    },
    {
      header: brand,
      name: "it_brand",
      className: "font12 text-center",
      hidden: false,
      width: 250,
      editor: "text",
    },
    {
      header: quantity,
      name: "it_stock_qty",
      hidden: false,
      width: 80,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      editor: "text",
    },

    {
      header: moq,
      name: "it_buy_min_qty",
      hidden: false,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 80,
      editor: "text",
    },

    {
      header: multiple,
      name: "it_buy_max_qty",
      hidden: false,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 80,
      editor: "text",
    },
    {
      header: "Date Code",
      name: "dc",
      className: "font12 text-center",
      hidden: false,
      width: 120,
      editor: "text",
    },
    {
      header: priceusd,
      name: "it_price_usd",
      hidden: false,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 90,
      editor: "text",
    },
    {
      header: "Lead TIme",
      name: "leadtime",
      className: "font12 text-center",
      hidden: false,
      width: 120,
      editor: "text",
    },
    {
      header: visible,
      name: "it_is_visual",
      hidden: false,
      align: "center",
      width: 80,
      editor: {
        type: "select",
        options: {
          listItems: [
            { text: "Y", value: "1" },
            { text: "N", value: "0" },
          ],
        },
      },
      formatter: ({ value }) => {
        return value === 1 || value === "1" ? "Y" : "N";
      },
    },
  ];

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
    await loadData();
  };

  const updateItem = async () => {
    const checkedRows = ref.current.getInstance().getCheckedRows();

    if (checkedRows == 0) {
      alert(getTranslation(lang, "inventorySelectWarning"));
      return;
    }

    let updateBody = [];
    for (const row of checkedRows) {
      updateBody.push({
        it_id: row.it_id,
        it_maker: row.it_maker,
        it_name: row.it_name,
        it_brand: row.it_brand,
        it_stock_qty: row.it_stock_qty,
        it_buy_min_qty: row.it_buy_min_qty,
        it_buy_max_qty: row.it_buy_max_qty,
        it_is_visual: Number(row.it_is_visual),
        dc: row.dc,
        it_price_usd: row.it_price_usd,
        leadtime: row.leadtime,
      });
    }

    let updateURL =
      process.env.ONDA_API_URL + "/api/marketplace/buyer/ondaparts";
    const res = await axios.patch(updateURL, updateBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (res.data.status === 200) {
      alert(getTranslation(lang, "inventorySelectModifyComplete"));
      location.reload();
    } else {
      alert(getTranslation(lang, "inventorySelectModifyWarning"));
    }
  };
  const delItem = async () => {
    const checkedRows = ref.current.getInstance().getCheckedRows();

    if (checkedRows == 0) {
      alert(getTranslation(lang, "inventorySelectWarning"));
      return;
    }

    let delBody = [];
    for (const row of checkedRows) {
      delBody.push({
        it_id: row.it_id,
      });
    }

    let delURL = process.env.ONDA_API_URL + "/api/marketplace/buyer/ondaparts";
    const res = await axios.delete(delURL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
      data: delBody,
    });

    if (res.data.status === 200) {
      alert(getTranslation(lang, "inventorySelectDeleteComplete"));
      location.reload();
    } else {
      alert(getTranslation(lang, "inventorySelectDeleteWarning"));
    }
  };
  const showItem = async () => {
    const checkedRows = ref.current.getInstance().getCheckedRows();

    if (checkedRows == 0) {
      alert(getTranslation(lang, "inventorySelectWarning"));
      return;
    }

    let updateBody = [];
    for (const row of checkedRows) {
      updateBody.push({
        it_id: row.it_id,
        it_maker: row.it_maker,
        it_name: row.it_name,
        it_brand: row.it_brand,
        it_stock_qty: row.it_stock_qty,
        it_buy_min_qty: row.it_buy_min_qty,
        it_buy_max_qty: row.it_buy_max_qty,
        it_is_visual: 1,
      });
    }

    let updateURL =
      process.env.ONDA_API_URL + "/api/marketplace/buyer/ondaparts";
    const res = await axios.patch(updateURL, updateBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (res.data.status === 200) {
      alert(getTranslation(lang, "inventorySelectModifyComplete"));
      location.reload();
    } else {
      alert(getTranslation(lang, "inventorySelectModifyWarning"));
    }
  };
  const hiddenItem = async () => {
    const checkedRows = ref.current.getInstance().getCheckedRows();

    if (checkedRows == 0) {
      alert(getTranslation(lang, "inventorySelectWarning"));
      return;
    }

    let updateBody = [];
    for (const row of checkedRows) {
      updateBody.push({
        it_id: row.it_id,
        it_maker: row.it_maker,
        it_name: row.it_name,
        it_brand: row.it_brand,
        it_stock_qty: row.it_stock_qty,
        it_buy_min_qty: row.it_buy_min_qty,
        it_buy_max_qty: row.it_buy_max_qty,
        it_is_visual: 0,
      });
    }

    let updateURL =
      process.env.ONDA_API_URL + "/api/marketplace/buyer/ondaparts";
    const res = await axios.patch(updateURL, updateBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (res.data.status === 200) {
      alert(getTranslation(lang, "inventorySelectModifyComplete"));
      location.reload();
    } else {
      alert(getTranslation(lang, "inventorySelectModifyWarning"));
    }
  };

  const handlePageChange = (page) => setPage(page);

  const handleRadio = async (e) => {
    setPage(1);
    // 체크 박스 변경
    setCheckBox(Number(e));
  };

  // 10개,30개,50개,100개 씩 보기
  const _handlePerPage = async (e) => {
    setPerPage(Number(e.target.value));
    setPage(1);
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

  useEffect(() => {
    const gridInstance = ref.current.getInstance();

    // 기존 이벤트
    gridInstance.on("dblclick", (ev) => OnGrid_DblClick(ev));
    gridInstance.on("afterChange", (ev) => OnGrid_AfterChange(ev));

    loadData();
    fetchData();
    TuiGrid.setLanguage(lang === "en" ? "en" : "ko");
  }, [page, checkBox, perPage]);

  return (
    <>
      <div className="mb-5 estimate-detail__body purchase_body">
        <div id="condition_container">
          <div className="search_wrap">
            <div className="search_container">
              <Box className="search_container_box">
                <Select width="120px" onChange={onSelect} value={type}>
                  <option value="it_name">
                    {getTranslation(lang, "originalPartnumber")}
                  </option>
                  <option value="it_brand">
                    {getTranslation(lang, "marketplaceManufcaturer")}
                  </option>
                </Select>
                <Input
                  placeholder={getTranslation(lang, "inventoryStatusFilter")}
                  onChange={searchText}
                  value={keyword}
                  onKeyPress={_handleEnter}
                />
                <button text="조회" onClick={_handleSearch}>
                  {getTranslation(lang, "search")}
                </button>
              </Box>
            </div>
            <div className="radio_container">
              <RadioGroup
                defaultValue={2}
                onChange={handleRadio}
                value={checkBox}
              >
                {" "}
                <Radio value={2}> {getTranslation(lang, "all")}</Radio>
                <Radio value={1}> {getTranslation(lang, "visibleY")}</Radio>
                <Radio value={0}> {getTranslation(lang, "visibleN")}</Radio>
              </RadioGroup>
            </div>
          </div>
          <div className="search_graph">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title={lang === "en" ? "total" : "총"}
            />
          </div>
        </div>
        <div className="btns_container">
          <div className="inventory_btns">
            <div>
              <button onClick={updateItem}>
                {getTranslation(lang, "inventoryModify")}
              </button>
              <button onClick={showItem}>
                {getTranslation(lang, "inventoryVisibleShow")}
              </button>
              <button onClick={hiddenItem}>
                {getTranslation(lang, "inventoryHidden")}
              </button>
              <button onClick={delItem}>
                {getTranslation(lang, "inventoryDelete")}
              </button>
              <div className="quote_view_cnt">
                <Select onChange={_handlePerPage} value={perPage}>
                  <option value="10">
                    10{getTranslation(lang, "viewName")}
                  </option>
                  <option value="30">
                    30{getTranslation(lang, "viewName")}
                  </option>
                  <option value="50">
                    50{getTranslation(lang, "viewName")}
                  </option>
                  <option value="100">
                    100{getTranslation(lang, "viewName")}
                  </option>
                  <option value="200">
                    200{getTranslation(lang, "viewName")}
                  </option>
                  <option value="300">
                    300{getTranslation(lang, "viewName")}
                  </option>
                  <option value="500">
                    500{getTranslation(lang, "viewName")}
                  </option>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div
          className={style.order_conditions_table}
          id="inventory_detail_body"
        >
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
    </>
  );
}
