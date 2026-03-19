import React, { useState, useRef, useEffect } from "react";
import ReactDOM from "react-dom";
import Grid from "@toast-ui/react-grid";
import TuiGrid from "tui-grid";
import { loadProgressBar } from "axios-progress-bar";
import EasyEdit from "react-easy-edit";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faTimes, faEdit } from "@fortawesome/free-solid-svg-icons";
import qs from "qs";
import Swal from "sweetalert2";
import { decodeToken, isLoginCheck } from "../../provider/auth";
import { GetCookie } from "../../provider/common";
import { useRouter } from "next/router";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";

import "tui-grid/dist/tui-grid.min.css";
import "axios-progress-bar/dist/nprogress.css";
import SimplePieChart from "../chart/simplepiechart";
import { useNotification } from "../../provider/notificationContext";
import useTuiGridThemeBlack from "../../hooks/useTuiGridThemeBlack";
// 전역변수
const axios = require("axios").default;
//백엔드 URL 처리 부분 통합
const apiUrl = process.env.ONDA_API_URL + "/api/quotation/guest/list";
//그리드 기본적으로 한글화 진행
TuiGrid.setLanguage("ko");

// 커스텀 모달 컴포넌트 추가
const CustomModal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: "white",
          borderRadius: "5px",
          padding: "20px",
          maxWidth: "500px",
          width: "100%",
          maxHeight: "80vh",
          overflow: "auto",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "15px",
          }}
        >
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            &times;
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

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
    }
    ReactDOM.render(element, this.el);
  }
}
export class EsitmateCustomPartnumberRenderer {
  constructor(props) {
    const el = document.createElement("a");
    this.el = el;
    this.value = props.value; // 초기 값
    this.render(props);
  }

  getElement() {
    return this.el;
  }

  render(props) {
    this.el.classList.add("ml-2");
    // 수정된 text로 변경한다.
    let row = props.grid.getRow(props.rowKey);
    this.el.textContent = props.value;
    if (row.stock_no) {
      this.el.href = `/parts/view/PD${Number(row.stock_no)}`;
      this.el.target = "_blank";
      this.el.classList.add("text-primary");
    }
    if (row.data_num !== null) {
      if (row.data_type === "child") {
        this.el.classList.add("font12");
      } else {
        this.el.classList.add("font-weight-bold");
      }
      // 초기값과 변경된 값이 다르다면
      if (props.value) {
        if (this.value !== props.value) {
          const i = document.createElement("i");
          i.className = "fas fa-check text-success ml-2";
          this.el.append(i);
        } else {
        }
        this.value = props.value;
      }
    }

    // 상태가 완료가 아닌 경우 체크박스 비활성화
    if (row.state_selected !== "완료") {
      props.grid.uncheck(props.rowKey);
      props.grid.disableRowCheck(props.rowKey);
    }

    // 발주가 진행되었다면 비활성화
    if (row.is_order === "Y") {
      props.grid.uncheck(props.rowKey);
      props.grid.disableRowCheck(props.rowKey);
    }
  }
}

export class EstimateGridCustomMathedRenderer {
  constructor(props) {
    this.render(props);
  }

  getElement() {
    return this.el;
  }

  render(props) {
    const row = props.grid.getRow(props.rowKey);
    this.el = document.createElement("span");
    if (row.data_type === "parent") {
      const i = document.createElement("i");
      if (row.stock === false && row.replacements.length === 0) {
        // 매칭 안된 견적이고 대체품도 없다면
        i.className = "fas fa-ban fa-lg text-danger";
      } else if (row.stock === false && row.replacements.length > 0) {
        // 매칭정보가 없고 대체품이 있는 품목이라면
        i.className = "fas fa-exclamation-triangle fa-lg text-warning";
      } else {
        // 제대로 매칭된 품목이라면
        i.className = "far fa-check-circle fa-lg text-primary";
      }
      this.el.appendChild(i);
    }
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
          alert("숫자만 입력 가능합니다");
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

export class EstimateCustomDataSheetLinkButtonRenderer {
  constructor(props) {
    const el = document.createElement("i");
    this.el = el;
    if (props.value) {
      this.render(props);
    }
  }

  getElement() {
    return this.el;
  }

  render(props) {
    this.el.className = "far fa-file-pdf pointer text-danger font-20";
    this.el.setAttribute("style", "font-size:1.5em;");
    this.el.setAttribute("target", "_blank");
    if (props.value) {
      this.el.onclick = function (event) {
        Swal.fire({
          icon: "question",
          text: "데이터 시트를 확인하시겠습니까?",
          showCancelButton: true,
          cancelButtonText: "취소",
          confirmButtonText: "확인",
        }).then((result) => {
          if (result.value) {
            window.open(String(props.value));
          }
        });
      };
    }
  }
}

// 견적서 tui grid
export default function EstimateGrid(props) {
  const urlParams = new URLSearchParams(window.location.search);
  loadProgressBar();
  const ref = useRef();
  const router = useRouter();
  const lang = detectLanguage(router);

  useTuiGridThemeBlack();

  const es_id = props.es_id;
  const email = props.email;
  const [data, setData] = useState();
  const [dataLink, setDataLink] = useState("");
  const [collapseAllText, setCollapseAllText] = useState(
    lang === "en" ? "Collapse" : "접기"
  );
  const [mb_id, setMbId] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  // 팝업 관련 state
  const [showPopup, setShowPopup] = useState(false);
  const [popupComment, setPopupComment] = useState("");
  const { fetchNotiCount } = useNotification();

  const fetchData = async () => {
    setIsLoading(true);

    try {
      const token = await GetCookie("ondaPcToken");
      const country = lang === "en" ? "en" : "kr";
      // API 호출 예시
      const URL =
        process.env.ONDA_API_URL +
        "/api/quotation/ondapartsStatus?es_id=" +
        es_id +
        "&country=" +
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

  const getData = async () => {
    const URL =
      process.env.ONDA_API_URL + `/api/quotation/ondaparts/list/${es_id}`;

    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (res.data.status === 200) {
      setData(res.data.data);
      setDataLink(res.data.data_link);

      const gridInstance = ref.current?.getInstance();
      if (gridInstance) {
        gridInstance.expandAll();
      }

      return;
    }
  };

  const checkedRows = () => {
    return ref.current.getInstance().getCheckedRows();
  };
  // 장바구니 담기
  const addCart = async (props) => {
    const rows = checkedRows().map(function (row) {
      return row.price_no;
    });

    // 상단 rows에서 price_no가 undefined로 나오는 대체품들을 제외하는 필터
    const filteredPriceNo = (rows, value) => {
      return rows.filter((ele) => {
        return ele != value;
      });
    };

    // price_no가 undefined인 대체품들이 제외되어 가공된 rows
    // 대체품 checkbox는 global.css에서 display : none 처리함
    const removeUndefinedRows = filteredPriceNo(rows, undefined);

    if (removeUndefinedRows.length > 0) {
      if (
        confirm(
          `${removeUndefinedRows.length}개 부품을 장바구니에 담으시겠습니까?`
        )
      ) {
        axios
          .post(
            process.env.PANDA_API_URL + "/api/cart/estimate",
            {
              ep_nos: removeUndefinedRows,
              mb_id: mb_id,
              es_id: Number(es_id),
            },
            {
              headers: {
                Authorization: "Bearer " + (await GetCookie("token")),
              },
            }
          )
          .then((res) => {
            if (res.data.status && res.data.status === 200) {
              if (
                !confirm(
                  "상품을 장바구니에 담았습니다. 장바구니로 이동하시겠습니까?"
                )
              )
                return false;
              location.href = "/cart/view";
            } else {
              alert(res.data.msg);
            }
          });
      }
    } else {
      return alert(getTranslation(lang, "detailRfqNoData"));
    }
  };

  const no = getTranslation(lang, "no");
  const partnumber = getTranslation(lang, "originalPartnumber");
  const partnumber_seller = getTranslation(lang, "originalSellerPartnumber");
  const status = getTranslation(lang, "status");
  const brand = getTranslation(lang, "marketplaceManufcaturer");
  const quantity = getTranslation(lang, "quantity");
  const requestPrice = getTranslation(lang, "requestPrice");
  const totalPrice = getTranslation(lang, "totalPrice");
  const totalPriceCurrency = getTranslation(lang, "currency");
  const datecode = getTranslation(lang, "datecode");
  const PackageCase = getTranslation(lang, "PackageCase");
  const leadTime = getTranslation(lang, "leadTime");
  const columnStatusOptions = {
    header: status,
    name: lang === "en" ? "state_en" : "state_kr",
    width: 70,
    align: "center",
    className: "font12",
  };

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
    },
    {
      header: partnumber,
      name: "partnumber",
      minWidth: 130,
      className: "font12",
      renderer: {
        type: EsitmateCustomPartnumberRenderer,
      },
      hidden: false,
    },
    {
      header: partnumber_seller,
      name: "partnumber_seller",
      minWidth: 150,
      className: "font12",
      renderer: {
        type: EsitmateCustomPartnumberRenderer,
      },
      hidden: false,
    },
    columnStatusOptions,
    {
      header: brand,
      name: "manufacturer",
      minWidth: 110,
      className: "font12",
      hidden: false,
    },
    {
      header: quantity,
      name: "quantity",
      hidden: false,
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      width: 30,
    },
    {
      header: requestPrice,
      name: "price",
      align: "center",
      className: "text-primary font-weight-bold",
      hidden: false,
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "float",
        },
      },
      width: 90,
      filter: "select",
    },
    {
      header: totalPriceCurrency,
      name: "price_currency",
      align: "center",
      minWidth: 74,
      className: "font12",
      hidden: false,
    },
    {
      header: totalPrice,
      name: "korean_total_est_price",

      align: "center",
      hidden: false,
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "float",
        },
      },
      width: 100,
      filter: "select",
    },
    {
      header: datecode,
      name: "dc",
      width: 90,
      className: "font-10",
    },
    {
      header: PackageCase,
      name: "packaging",
      width: 100,
      className: "font-10",
    },
    {
      header: leadTime,
      name: "lead_time",
      width: 100,
      className: "font-10",
    },
  ];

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
    getData(es_id, email);
    fetchData();
    sendReadUrl();
  }, []);

  const save = (value) => {
    const body = {
      p_es_name: value,
      p_es_id: es_id,
    };
    axios
      .patch(process.env.ONDA_API_URL + `/api/quotation/name`, body)
      .then((res) => {
        if (res.data.status === 200) {
          alert(getTranslation(lang, "changedRfqName"));
        } else {
          alert(getTranslation(lang, "changedRfqNameError"));
        }
      });
  };

  const CustomDisplay = (data) => {
    return (
      <div className="text-primary">
        <FontAwesomeIcon icon={faEdit} className="mr-2" />
        <span className="font-weight-bold">{data.value}</span>
      </div>
    );
  };

  const collapseAll = () => {
    if (lang === "en") {
      setCollapseAllText(collapseAllText === "Expand" ? "Collapse" : "Expand");
      if (collapseAllText === "Expand") {
        ref.current.getInstance().expandAll();
      } else {
        ref.current.getInstance().collapseAll();
      }
    } else {
      setCollapseAllText(collapseAllText === "펴기" ? "접기" : "펴기");
      if (collapseAllText === "펴기") {
        ref.current.getInstance().expandAll();
      } else {
        ref.current.getInstance().collapseAll();
      }
    }
  };

  const isDuplicateOrder = (checkedLists) => {
    const dtlIdCount = {};

    for (const row of checkedLists) {
      if (row.data_num === null) {
        const dtl_id = row.q_dtl_id;

        dtlIdCount[dtl_id] = (dtlIdCount[dtl_id] || 0) + 1;

        if (dtlIdCount[dtl_id] >= 2) {
          Swal.fire("동일한 부품번호 중복 발주 입니다. 확인해주세요.");
          return false;
        }
      }
    }
    return false; // 중복이 없음
  };

  // 확정 버튼을 누르게 되면 데이터를 리퀘스트에 보내는것
  const requestOrder = () => {
    // 상세 페이지로 들어가기
    if (dataLink !== null) {
      window.location.href = lang === "ko" ? dataLink : "/en" + dataLink;
    }
    // 장바구니에 넣기
    if (dataLink === null) {
      // 체크 된 애들을 가져온다.
      const checkedLists = ref.current.getInstance().getCheckedRows();
      const body = [];

      // validaiton 확정 부품 번호를 선택해주세요.
      if (checkedLists.length === 0) {
        Swal.fire(getTranslation(lang, "detailRfqNoData"));
        return false;
      }
      // 부품번호가 동일할 경우 경고창
      if (isDuplicateOrder(checkedLists)) {
        // 중복 발주가 있을 때의 처리
        return;
      }

      for (const row of checkedLists) {
        // parent 는 제거
        if (row.quotataionnumber !== undefined) {
          body.push({
            q_dtl_id: row.q_dtl_id,
            seller_id: row.it_maker,
            partnumber: row.partnumber,
            manufacturer: row.manufacturer,
            qty: row.quantity,
            price_krw: row.price,
            price_currency: row.price_currency,
            price_amount: row.korean_total_est_price,
            rply_id: row.quotataionnumber,
          });
        }
      }

      const announce = getTranslation(lang, "addToCartConfirmationMessage");
      const cancle = getTranslation(lang, "cancel");
      const confirm = getTranslation(lang, "confirm");
      const endAnnounce = getTranslation(
        lang,
        "confirmToCartConfirmationMessage"
      );

      Swal.fire({
        icon: "question",
        text: announce,
        showCancelButton: true,
        cancelButtonText: cancle,
        confirmButtonText: confirm,
        width: "50em",
      }).then(async (res) => {
        if (res.value) {
          await axios
            .post(
              process.env.ONDA_API_URL + "/api/order/shoppingCartOndaparts",
              body,
              {
                headers: {
                  Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
                },
              }
            )
            .then((res) => {
              if (res.data.status === 200) {
                window.location.href =
                  lang === "ko" ? "/cart/view" : "/en/cart/view";
                // [TODO] Done 페이지로 이동 할 것
              }
            });
        }
      });
    }
  };

  // 코멘트를 팝업으로 열기
  const openCommentPopup = (comment) => {
    setPopupComment(comment);
    setShowPopup(true);
  };

  if (data) {
    return (
      <div className="mb-5 rfq_detail_section">
        <div className="rfq_detail_body">
          <h1 className="rfq_detail_body_tit">
            {getTranslation(lang, "detailRfq")}{" "}
          </h1>

          <table className="order_detail_item_table quote_detail_item_table">
            <colgroup>
              <col width="30%" />
              <col />
              <col width="20%" />
            </colgroup>
            <thead>
              <tr>
                <th>
                  {getTranslation(lang, "nameRfq")}
                  <i className="xi-check"></i>
                </th>
                <th>{getTranslation(lang, "numberRfq")}</th>

                <th>{getTranslation(lang, "requestParts")}</th>
                <th>{getTranslation(lang, "deliveryDate")}</th>
                <th>{getTranslation(lang, "createRfqComments")}</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  <EasyEdit
                    type="text"
                    onSave={save}
                    saveButtonLabel={<FontAwesomeIcon icon={faCheck} />}
                    cancelButtonLabel={<FontAwesomeIcon icon={faTimes} />}
                    attributes={{ name: "awesome-input", id: 1 }}
                    displayComponent={<CustomDisplay />}
                    value={data[0].p_es_name}
                  />
                </td>
                <td>
                  <span>{data[0].p_es_id}</span>
                </td>
                <td>
                  <span>{Number(data.length).toLocaleString()}</span>
                </td>
                <td>
                  <span>
                    {data[0].dlv_date ? data[0].dlv_date.split("T")[0] : ""}
                  </span>
                </td>
                <td>
                  {data[0].comment && (
                    <button
                      style={{
                        background: "#f0f0f0",
                        border: "1px solid #ddd",
                        borderRadius: "3px",
                        padding: "2px 8px",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                      onClick={() => openCommentPopup(data[0].comment)}
                    >
                      {getTranslation(lang, "requestButton")}
                    </button>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
          <div className="rfq_body_m">
            <div className="rfq_body_li">
              <div>
                <div className="rfq_li_tp">
                  <div className="rfq_li_number">
                    <p>
                      {" "}
                      {getTranslation(lang, "nameRfq")}
                      <i className="xi-check"></i>
                    </p>
                    <span>
                      <EasyEdit
                        type="text"
                        onSave={save}
                        saveButtonLabel={<FontAwesomeIcon icon={faCheck} />}
                        cancelButtonLabel={<FontAwesomeIcon icon={faTimes} />}
                        attributes={{ name: "awesome-input", id: 1 }}
                        displayComponent={<CustomDisplay />}
                        value={data[0].p_es_name}
                      />
                    </span>
                  </div>
                  <div className="rfq_li_od">
                    <p>{getTranslation(lang, "numberRfq")}</p>
                    <span>{data[0].p_es_id}</span>
                  </div>
                </div>
                <div className="rfq_li_btm">
                  <div className="rfq_li_total">
                    <p>{getTranslation(lang, "requestParts")}</p>
                    <div className="status">
                      <div>{Number(data.length).toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="rfq_li_date">
                    <p>{getTranslation(lang, "deliveryDate")}</p>
                    <div>
                      {" "}
                      {data[0].dlv_date ? data[0].dlv_date.split("T")[0] : ""}
                    </div>
                  </div>
                  <div className="rfq_li_date">
                    <p>{getTranslation(lang, "createRfqComments")}</p>
                    <div>
                      {" "}
                      {data[0].comment && (
                        <button
                          style={{
                            background: "#f0f0f0",
                            border: "1px solid #ddd",
                            borderRadius: "3px",
                            padding: "2px 8px",
                            fontSize: "12px",
                            cursor: "pointer",
                          }}
                          onClick={() => openCommentPopup(data[0].comment)}
                        >
                          {getTranslation(lang, "requestButton")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="purchase_detail_chart">
            <SimplePieChart
              chartData={chartData}
              onRefresh={fetchData}
              isLoading={isLoading}
              title={lang === "en" ? "total" : "총"}
            />
          </div>
        </div>
        <div className="quote_detail_btns">
          <button
            type="button"
            onClick={(e) => {
              collapseAll(e);
            }}
            style={{
              width: "100px", // 또는 필요한 너비로 조정
              textAlign: "center", // 버튼 내 텍스트 중앙 정렬
            }}
          >
            {collapseAllText}
          </button>
          <button
            type="button"
            onClick={() => {
              requestOrder();
            }}
          >
            {/* 최종상태에 따라 이름이 변경되고 A tag 로 변경되게 한다. 1개 조건은 세부로 2개 조건은 검색으로 같으면 세부로  */}
            {dataLink === null
              ? getTranslation(lang, "confirmRfqDetail")
              : getTranslation(lang, "confrimRfqMove")}
          </button>
        </div>
        <div
          className="estimate_quote_gird_body quote_detail_goods_body"
          style={{ width: "100%", overflowX: "auto", minWidth: "800px" }}
        >
          <Grid
            className=""
            ref={ref}
            data={data}
            columns={columns}
            columnOptions={{ resizable: true }}
            heightResizable={false}
            bodyHeight={"auto"}
            treeColumnOptions={{
              name: "partnumber",
              useIcon: false,
              useCascadingCheckbox: true,
            }}
            rowHeaders={[{ type: "checkbox", checked: false }]}
          />
        </div>

        {/* ChakraProvider 대신 CustomModal 사용 */}
        <CustomModal
          isOpen={showPopup}
          onClose={() => setShowPopup(false)}
          title={getTranslation(lang, "requestComment")}
        >
          <div style={{ whiteSpace: "pre-wrap" }}>{popupComment}</div>
        </CustomModal>
        <a
          href={
            window.location.href.includes("/en/")
              ? "/en/purchase/lists"
              : "/purchase/lists"
          }
          className="lists_go_back_btn"
        >
          {window.location.href.includes("/en/") ? "Go Back" : "뒤로가기"}
        </a>
      </div>
    );
  } else {
    return <></>;
  }
}
