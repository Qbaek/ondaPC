import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Text,
  Button,
  ModalOverlay,
  ModalHeader,
  ModalCloseButton,
  ModalBody,
  ModalFooter,
  Modal,
  useDisclosure,
  Center,
  Box,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
} from "@chakra-ui/react";
import Grid from "@toast-ui/react-grid";
import TuiGrid from "tui-grid";
import { loadProgressBar } from "axios-progress-bar";
import { decodeToken, isLoginCheck } from "../provider/auth";
import style from "../styles/Home.module.css";
import { GetCookie } from "../provider/common";
import {
  EstimateDataNumCustomRenderer,
  EstimateCustomCommonRenderer,
} from "../components/renderer";

import "tui-grid/dist/tui-grid.min.css";
import "axios-progress-bar/dist/nprogress.css";
// 전역변수
const axios = require("axios").default;
// Toast-ui에서 사용하는 Grid css
TuiGrid.setLanguage("ko");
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
      background: "#ddfe",
      text: "#7a7a7a",
    },
  },
});

async function getPartnerData(keyword) {
  try {
    let URL = process.env.ONDA_API_URL + "/api/partner/findName";
    if (keyword) {
      URL += `?keyword=${keyword}`;
    }
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
      },
    });
    if (res.data.status === 200) {
      return res.data;
    }
    if (res.data.status === 204) {
      return null;
    }
    return 0;
  } catch (e) {
    return 0;
  }
}
async function confirmMessage(message) {
  if (confirm(message) === true) {
    return "YES";
  }
  return "NO";
}

// 견적서 tui grid
export default function EstimateGrid(props) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const urlParams = new URLSearchParams(window.location.search);
  loadProgressBar();
  const ref = useRef();

  const ref_partner = useRef();
  const ref_estimate_partner = useRef();

  const es_id = props.es_id;
  const type = urlParams.get("type");
  const [data, setData] = useState();
  const [keyword, setKeyword] = useState();
  const [mb_id, setMbId] = useState(null);

  const [dataPartner, setDataPartner] = useState();
  const [dataSendPartner, setDataSendPartner] = useState();
  const [checkDeleteKey, setCheckDeleteKey] = useState();
  const [downExcel, setDownExcel] = useState(0);
  const [esName, setEsName] = useState("");

  useEffect(() => {
    initPartnerData();
  }, []);

  const initPartnerData = async () => {
    try {
      const res = await getPartnerData();
      setDataPartner(res.data.partners);
    } catch (e) {
      console.log(e);
    }
  };

  const urlFromOndaQuotation =
    process.env.ONDA_API_URL + `/api/quotation/buyer/list/${es_id}`;

  // 데이터 로드
  const loadData = async (props) => {
    await axios
      .get(urlFromOndaQuotation, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      })
      .then((res) => {
        console.log(res);
        for (const item of res.data.data) {
          if (item._children) {
            for (const child of item._children) {
              if (child["state_kr"] == "견적요청") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-red"] },
                };
                setDownExcel(1);
              }

              if (child["state_kr"] == "견적완료") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-yellow"] },
                };
                setDownExcel(1);
              }

              if (child["state_kr"] == "완료") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-green"] },
                };
                setDownExcel(1);
              }

              if (child["state_kr"] == "삭제") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-green"] },
                };
                setDownExcel(1);
              }

              if (child["state_kr"] == "재요청") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-requotation"] },
                };
                setDownExcel(1);
              }
              if (child["state_kr"] == "재완료") {
                child["_attributes"]["className"] = {
                  column: { state_kr: ["cell-rereply"] },
                };
                setDownExcel(1);
              }
            }
          }
        }

        setEsName(res.data.data[0].p_es_name);

        if (res.data.data.length > 0) {
          setData(res.data.data);
        }

        if (res.data.data.length === 0) {
          setData("undefined");
        }
      });
  };

  const downloadFile = () => {
    // 토큰 설정 -> 해당 유저 it_maker 값 필요
    let reqUrl =
      process.env.ONDA_API_URL +
      "/api/excel/download/master/quotation?esId=" +
      es_id;
    let fileName = "ondaparts_quotation.xlsx";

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
        alert("견적서 다운로드가 완료되었습니다.");
      })
      .catch(() => alert("다운로드 에러"));
  };

  const getMbId = async () => {
    //로그인 했을때만 mb_id를 던지도록 보완
    const isLogin = await isLoginCheck();
    if (isLogin) {
      const info = await decodeToken();
      setMbId(info.payload.mb_id);
    } else {
      setMbId(null);
    }
  };

  // 컬럼 설정
  const columns = [
    {
      header: "순번",
      name: "data_num",
      width: 30,
      align: "center",

      className: "font12 text-center",
      renderer: {
        type: EstimateDataNumCustomRenderer,
      },

      filter: "select",
    },
    {
      header: "셀러견적번호",
      name: "quotataionnumber",
      className: "font12",
      width: 80,
      hidden: false,
      filter: "select",
      align: "center",
    },
    {
      header: "부품번호",
      name: "partnumber",
      className: "font12",
      width: 150,
      hidden: false,
      filter: "select",
      align: "center",
    },
    {
      header: "셀러 부품번호",
      name: "partnumber_seller",
      className: "font12",
      width: 150,
      hidden: false,
      filter: "select",
      align: "center",
    },
    {
      header: "상태",
      name: "state_kr",
      minWidth: 50,
      hidden: false,
      align: "center",
    },
    {
      header: "제조사",
      name: "manufacturer",
      className: "font12",
      hidden: false,
      minWidth: 130,
      align: "center",
    },
    {
      header: "공급자",
      name: "name",
      className: "font12",
      hidden: true,
      minWidth: 60,
      align: "center",
    },
    {
      header: "SKU",
      name: "sku",
      className: "font12",
      hidden: false,
      minWidth: 60,
      align: "center",
    },

    {
      header: "요청수량",
      name: "quantity",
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
      align: "center",
    },
    {
      header: "견적수량",
      name: "stock",
      className: "font12",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "number",
        },
      },
      align: "center",
      width: 60,
      className: "font-12",
    },

    {
      header: "원가",
      name: "cost_price",
      align: "center",
      hidden: false,
      editor: "text",
      align: "center",
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "float",
        },
      },
      width: 60,
      filter: "select",
    },
    {
      header: "견적가",
      name: "price",
      className: "text-primary font-weight-bold",
      align: "center",
      editor: "text",
      hidden: false,
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "float",
        },
      },
      width: 60,
      filter: "select",
    },
    {
      header: "공급가액",
      name: "korean_total_est_price",
      className: "text-primary font-weight-bold",
      align: "center",
      hidden: false,
      renderer: {
        type: EstimateCustomCommonRenderer,
        options: {
          type: "float",
        },
      },
      width: 70,
      filter: "select",
    },
    {
      header: "제조일(D/C)",
      name: "dc",
      className: "font12",
      hidden: false,
      minWidth: 70,
      align: "center",
    },
    {
      header: "Package/Case",
      name: "packaging",
      className: "font12",
      hidden: false,
      minWidth: 70,
      align: "center",
    },
    {
      header: "납기(Lead Time)",
      name: "lead_time",
      className: "font12",
      hidden: false,
      minWidth: 70,
      align: "center",
    },
    {
      header: "등록일",
      name: "reg_date",
      className: "font12",
      hidden: false,
      width: 90,
      align: "center",
    },
    {
      header: "비고",
      name: "note",
      className: "font12",
      hidden: false,
      width: 200,
      align: "center",
    },
  ];

  const handleSearch = async () => {
    (async () => {
      if (keyword == null || keyword == "undefined") {
        alert("검색어 입력은 필수입니다.");
        return;
      }

      try {
        const res = await getPartnerData(keyword);
        setDataPartner(res.data.partners);
      } catch (e) {
        console.log(e);
      }
    })();
  };

  // 셀러 선택 견적요청하기
  const requestQuotationFromDistribution = async () => {
    // 추후 체크하는 견적 내역 변경때 사용
    let rows = ref.current.getInstance().getCheckedRows();

    // 견적을 선택하지 않았을 때,
    if (rows.length === 0) {
      alert("부품번호 선택은 필수입니다.");
      return;
    }

    // 본 견적서
    let parentRows = ref.current
      .getInstance()
      .getCheckedRows()
      .filter((list) => list.data_type === "parent");

    let checkParentStatus = parentRows.map(function (datum) {
      return datum.qr_status;
    });

    function findIncompleteParentsStatus(element) {
      if (element === "incomplete") {
        return true;
      }
    }

    const filteredIncompleteParents = checkParentStatus.filter(
      findIncompleteParentsStatus
    );

    // 셀러 견적
    let childRows = ref.current
      .getInstance()
      .getCheckedRows()
      .filter((list) => list.data_type === "child");

    //자식요소 견적 상태값 배열
    let checkChildrenStatus = childRows.map(function (child) {
      return child.qr_state;
    });

    const filterChildrenStatus = (checkChildrenStatus, value) => {
      return checkChildrenStatus.filter((ele) => {
        return ele != value;
      });
    };

    const childReplyStatus = filterChildrenStatus(
      checkChildrenStatus,
      "incomplete"
    );

    // 본래 견적서 클릭 했을 때
    // 본 견적서와 셀러 견적서를 함께 클릭했을 때
    if (
      (parentRows.length > 0 && childRows.length > 0) ||
      parentRows.length > 0
    ) {
      onOpen();
      return;
    }
  };

  // child 집어 넣기
  const makeChilds = async (parent) => {
    let childrenRows = ref_estimate_partner.current
      .getInstance()
      .getCheckedRows();

    let make = [];
    for (const child of childrenRows) {
      make.push({
        data_type: "child",
        partnumber: parent.partnumber,
        manufacturer: parent.manufacturer,
        es_id: parent.es_id,
        es_no: parent.es_no,
        it_maker: child.id,
        sku: "",
        qty: "",
        korean_price_attr: "",
        korean_est_price_attr: "",
        korean_total_est_price: "",
        quantity: parent.quantity,
        packaging: "",
        dc: "",
        stock: parent.stock,
        lead_time: "",
      });
    }
    return make;
  };

  // 셀러 선택 견적 요청한 후, 데이터 세팅
  const handleAfterData = async () => {
    let rows = ref.current.getInstance().getCheckedRows();
    // parent가 아닌 경우는 모두 삭제
    rows = rows.filter((element, i) => element.data_num != null);

    let childrenRows = ref_estimate_partner.current
      .getInstance()
      .getCheckedRows();
    let keywordRows = ref_partner.current.getInstance().getCheckedRows();
    let body = { quotationLists: [] };

    for (const parent of rows) {
      if (parent.dtl_id !== undefined) {
        body.quotationLists.push({
          data_type: "parent",
          dtl_id: parent.dtl_id,
          data_num: parent.data_num,
          partnumber: parent.partnumber,
          manufacturer: parent.manufacturer,
          it_maker: parent.it_maker,
          sku: parent.sku,
          qty: parent.qty,
          stock: parent.stock,
          quantity: parent.quantity,
          korean_price_attr: parent.korean_price_attr,
          korean_total_est_price: parent.korean_total_est_price,
          packaging: parent.packaging,
          dc: parent.dc,
          lead_time: parent.lead_time,
          es_id: parent.es_id,
          es_no: parent.es_no,
          req_id: parent.req_id,
          _children: await makeChilds(parent),
        });
      }
    }

    try {
      if (keywordRows == 0 && childrenRows == 0) {
        alert("셀러 선택은 필수입니다.");
        return;
      }
      if (childrenRows == 0) {
        alert("견적대상 셀러를 선택해 주세요.");
        return;
      }

      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/quotation/reply`,
        body
      );
      if (res.data.status === 200) {
        alert("견적 대상 셀러에 견적요청이 완료되었습니다.");
        setTimeout(function () {
          location.reload();
        }, 1000);
      } else {
        alert("다시 입력해주세요.");
      }

      onClose();
    } catch (e) {
      console.log(e);
    }
  };

  // 데이터 갱신하기
  const refreshTuiGrid = async (e) => {
    try {
      loadData(e);
    } catch (e) {
      console.log("err " + e);
    }
  };

  const expandTuiGrid = () => {
    try {
      ref.current.getInstance().expandAll();
    } catch (e) {
      console.log("err " + e);
    }
  };

  // [셀러 선택 젼적 요청하기] 모달창 검색
  const searchKeyword = useCallback((e) => {
    setKeyword(e.target.value);
  });

  const columns_def = [
    {
      header: "셀러번호",
      name: "id",
      minWidth: 130,
      className: "font12",
      hidden: false,
      filter: "select",
    },

    {
      header: "셀러명",
      name: "partner_name",
      minWidth: 260,
      className: "font12",
      hidden: false,
    },
  ];

  useEffect(() => {
    if (!data) {
      loadData(es_id);

      ref.current.getInstance().on("onGridUpdated", (ev) => expandTuiGrid());
    }
  }, []);

  if (data) {
    return (
      <>
        <div className="mb-5 estimate-detail__body">
          <div className={style.estimate_list_detail_btns}>
            <div className={style.estimate_list_detail_number}>
              <Table>
                <Thead>
                  <Th>
                    {" "}
                    <Text className={style.estimate_list_detail_number_name}>
                      견적서 번호
                    </Text>
                  </Th>
                  <Th>
                    {" "}
                    <Text className={style.estimate_list_detail_number_name}>
                      견적서 명
                    </Text>
                  </Th>
                </Thead>
                <Tbody>
                  <Tr>
                    <Td>{es_id}</Td>
                    <Td>{esName}</Td>
                  </Tr>
                </Tbody>
              </Table>
            </div>
            <div className={style.estimate_detail_left}>
              {downExcel === 1 ? (
                <>
                  {" "}
                  <Button
                    type="button"
                    className={style.estimate_list_detail_btn}
                    onClick={downloadFile}
                    style={{ marginRight: "10px", padding: "15px" }}
                  >
                    엑셀 다운로드
                  </Button>
                </>
              ) : (
                <>
                  {" "}
                  <Button
                    type="button"
                    className={style.estimate_list_detail_btn_cant}
                    style={{ marginRight: "10px", padding: "15px" }}
                  >
                    엑셀 다운로드
                  </Button>
                </>
              )}
            </div>
            <div className={style.estimate_detail_right}>
              <>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn}
                  onClick={refreshTuiGrid}
                  style={{ padding: "15px" }}
                >
                  갱신
                </Button>
              </>
            </div>
          </div>

          <div id="estimate_grid">
            <Grid
              bodyHeight={2000}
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
            />
          </div>
        </div>
      </>
    );
    // 데이터가 아예 없는 경우
  } else {
    return (
      <>
        <div className="mb-5 estimate-detail__body">
          <div className={style.estimate_list_detail_btns}>
            <div
              className={style.estimate_detail_left}
              style={{ fontWeight: "500", color: "#555", fontSize: "12.5px" }}
            >
              <Text
                style={{ display: "block", color: "#bbb", fontSize: "13px" }}
              >
                견적서 번호
              </Text>
              {es_id}
            </div>
            <div className={style.estimate_detail_right}>
              <div>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn_cant}
                >
                  셀러 선택 <br /> 견적요청하기
                </Button>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn_cant}
                >
                  판다파츠 <br /> 견적회신하기
                </Button>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn_cant}
                >
                  재견적 <br /> 요청
                </Button>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn_cant}
                  style={{ padding: "15px" }}
                >
                  삭제
                </Button>
                <Button
                  type="button"
                  className={style.estimate_list_detail_btn_cant}
                  onClick={refreshTuiGrid}
                  style={{ padding: "15px" }}
                >
                  갱신
                </Button>
              </div>
            </div>
          </div>

          <div id="estimate_grid">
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
            />
          </div>
        </div>
      </>
    );
  }
}
