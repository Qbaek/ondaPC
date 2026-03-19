import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import jspreadsheet from "jspreadsheet-ce";
import "../../node_modules/jexcel/dist/jexcel.css";
import {
  Box,
  Button,
  filter,
  Radio,
  RadioGroup,
  Flex,
  Tooltip,
  IconButton,
  Stack,
  ButtonGroup,
  Text,
  HStack,
  Icon,
  Badge,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@chakra-ui/react";
import { GetCookie } from "../../provider/common";
import { decodeToken } from "../../provider/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRedo,
  faUndo,
  faPlus,
  faMinus,
  faTable,
} from "@fortawesome/free-solid-svg-icons";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";

export default function InventoryMakeJexcel({
  isAgree,
  user,
  isGuest,
  isLogin,
}) {
  const [hide, setHide] = useState(1);
  const [combine, setCombine] = useState(1);
  const router = useRouter();
  const lang = detectLanguage(router);
  const { query } = router;
  const { isOpen, onOpen, onClose } = useDisclosure();

  const jRef = useRef(null);
  const options = {
    data: [[query.it_name, query.manufacturer, query.stock]],
    columns: [
      {
        type: "text",
        title: "*" + getTranslation(lang, "partnumber"),
        width: 315,
      },
      {
        type: "text",
        title: "*" + getTranslation(lang, "marketplaceManufcaturer"),
        width: 315,
      },
      {
        type: "text",
        title: "*" + getTranslation(lang, "quantity"),
        width: 152,
      },
      {
        type: "text",
        title: "Date Code",
        width: 152,
      },
      {
        type: "text",
        title: getTranslation(lang, "inventoryPriceUsd"),
        width: 152,
      },
      {
        type: "text",
        title: "Lead Time",
        width: 152,
      },
    ],
    style: {
      A: "background-color: orange;",
      C: "background-color: orange;",
    },
    minDimensions: [3, 10],
  };

  //파일업로드
  const ref = useRef();
  const hiddenFileInput = useRef(null);

  const handleClick = (event) => {
    event.preventDefault();
    onOpen(); // Open the modal instead of directly clicking the file input
  };

  const handleFileUploadClick = () => {
    hiddenFileInput.current.click();
  };

  const handleChange = (event) => {
    const [file] = [event.target.files[0]];
    uploadFile(file);
    onClose(); // Close the modal after file selection
    hiddenFileInput.current.value = "";
  };

  const uploadFile = async (file) => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const formData = new FormData();

    formData.append("file", file);

    const url =
      process.env.ONDA_API_URL +
      `/api/excel/upload/partner/inventory?company_id=${tokenInfo.payload.company_id}`;
    const option = {
      method: "POST",
      header: {
        "Content-Type": "multipart/form-data",
      },
      body: formData,
    };

    const response = await fetch(url, option);

    if (!response.ok) {
      const result = await response.json(); // 응답 본문 추출

      // 업로드 파일에 중복된 부품번호와 제조사가 있는 경우
      if (response.status === 409) {
        alert(lang === "ko" ? result.message_ko : result.message_en);
      }
      if (response.status === 422) {
        alert(lang === "ko" ? result.message_ko : result.message_en);
      }
      return;
    }

    if (response.ok) {
      alert(getTranslation(lang, "inventorySuccess"));

      if (lang === "ko") {
        router.push("/inventory/goods");
      } else {
        router.push("/en/inventory/goods");
      }

      return response; // 필요한 경우 응답 반환
    }
  };

  useEffect(() => {
    if (!jRef.current.jspreadsheet) {
      jspreadsheet(jRef.current, options);

      // 전역 스타일 추가
      const style = document.createElement("style");
      style.innerHTML = `
        /* 선택 버튼 스타일 */
        .jexcel_selectall {
          background-color: #3182ce !important;
          color: white !important;
        }
        
        /* 헤더 열 스타일 */
        .jexcel > thead > tr > td {
          background-color: #3182ce !important;
          color: white !important;
          font-weight: bold !important;
        }
        
        /* 행 번호 스타일 */
        .jexcel > tbody > tr > td.jexcel_row {
          background-color: #3182ce !important;
          color: white !important;
          font-weight: bold !important;
        }
        
        /* 모달 스타일 */
        .upload-modal {
          border-radius: 4px;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
          padding: 20px;
        }
        
        .upload-modal-content {
          text-align: center;
        }
        
        .upload-modal-buttons {
          margin-top: 20px;
          display: flex;
          justify-content: space-between;
        }
          
      `;
      document.head.appendChild(style);
    }
  }, [options]);

  // 행추가
  const addRow = () => {
    jRef.current.jexcel.insertRow();
  };
  // 행삭제
  const removeRow = () => {
    jRef.current.jexcel.deleteRow();
  };
  // 앞전으로
  const redo = () => {
    jRef.current.jexcel.redo();
  };
  // 이전으로
  const undo = () => {
    jRef.current.jexcel.undo();
  };

  // 견적등록
  const _handleInventoryInquiry = async () => {
    const axios = require("axios").default;

    // 배열로 된 데이터를 서버에 맞게 객체로 변환
    const datas = jRef.current.jspreadsheet.getData().map((arr) => {
      let obj = {};
      obj["partnumber"] = arr[0];
      obj["manufacturer"] = arr[1];
      obj["quantity"] = arr[2];
      obj["dc"] = arr[3];
      obj["priceusd"] = arr[4];
      obj["leadtime"] = arr[5];
      return obj;
    });
    // 비로그인으로 들어왔을때, 요청자 이름과, 이메일을 필수항목으로 입력하도록 하기

    // 제조사부품번호가 없는 것은 미리 필더링해서 없애기
    const filteredData = datas.filter((e) => {
      //견적등록 견적수량이 ,(콤마) 입력됐을 때 콤마가 프론트에서 제거되어 계산
      //견적 엑셀 등록의 경우 콤마가 자동적으로 계산되기 때문에, 견적등록 프론트에서 계산되도록 한다.
      // 또한 콤마의 개수에 상관 없이, 모든 콤마는 제거된다 (어떤 금액이건 콤마로 인한 오류는 발생하지 않는다.)
      let comma = /,/gi;
      e.quantity = e.quantity.replace(comma, "");
      return (
        e.partnumber !== null &&
        e.partnumber !== undefined &&
        e.partnumber !== ""
      );
    });

    // 제조사 부품번호 및 견적수량 항목을 입력했는지 유효값 검사
    if (filteredData.length == 0) {
      alert(getTranslation(lang, "inventoryWarningPartnumber"));
      setHide(1);
      return;
    }
    for (let e of filteredData) {
      if (e.partnumber == null || e.partnumber == "") {
        alert(getTranslation(lang, "inventoryWarningPartnumber"));
        setHide(1);
        return;
      }
      if (e.manufacturer == null || e.manufacturer == "") {
        alert(getTranslation(lang, "inventoryWarningManufacturer"));
        setHide(1);
        return;
      }
      if (e.quantity == null || e.quantity == "") {
        alert(getTranslation(lang, "inventoryWarningQuantity"));
        setHide(1);
        return;
      }
    }

    // 견적바구니에 넣기
    const makeBody = [];

    for (const row of filteredData) {
      makeBody.push({
        it_name: row.partnumber,
        it_brand: row.manufacturer,
        it_stock_qty: Number(row.quantity),
        dc: row.dc,
        it_price_usd: row.priceusd,
        leadtime: row.leadtime,
      });
    }
    const token = await GetCookie("ondaPcToken");

    try {
      const result = await axios.post(
        process.env.ONDA_API_URL + "/api/marketplace/buyer/ondaparts",
        makeBody,
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ` + token,
          },
        }
      );
      if (result.data.status === 200) {
        alert(getTranslation(lang, "inventorySuccess"));
        if (lang === "ko") {
          router.push("/inventory/goods");
        } else {
          router.push("/en/inventory/goods");
        }

        // [TODO] 회원 비회원 구분하여 견적 이동까지 할 것
        setHide(1);
        return;
      } else {
        if (result.data.status === 409) {
          alert(
            lang === "ko" ? result.data.message_ko : result.data.message_en
          );
        }
        if (result.data.status === 422) {
          alert(
            lang === "ko" ? result.data.message_ko : result.data.message_en
          );
        }
        return;
      }
    } catch (e) {
      alert(getTranslation(lang, "inventoryFail"));
    }
    setHide(1);
    return;
  };

  return (
    <>
      <Box>
        <Box className="buyer_request_control_btn">
          <Box>
            <Button
              className="estimate-request__btn"
              onClick={undo}
              height="40px!important"
            >
              <FontAwesomeIcon
                icon={faUndo}
                fontSize="20px!important"
                size="xs"
                color="white"
              />
            </Button>
            <Button
              className="estimate-request__btn"
              onClick={redo}
              height="40px!important"
            >
              <FontAwesomeIcon
                icon={faRedo}
                fontSize="5px!important"
                size="xs"
                color="white"
              />
            </Button>
            <Button
              className="estimate-request__btn"
              onClick={addRow}
              height="40px!important"
            >
              <FontAwesomeIcon
                icon={faPlus}
                fontSize="5px!important"
                size="xs"
                color="white"
              />
            </Button>

            <Button
              className="estimate-request__btn"
              onClick={removeRow}
              height="40px!important"
            >
              <FontAwesomeIcon
                icon={faMinus}
                fontSize="5px!important"
                size="xs"
                color="white"
              />
            </Button>
          </Box>
          <div className="make_template_btns">
            <a
              href={`${process.env.ONDA_API_URL}/api/excel/download/marketplace/uploadXlsSample`}
              alt="재고 엑셀 예시 다운로드"
            >
              {getTranslation(lang, "inventoryUplaodTemplate")}
            </a>
            <a href="#" onClick={handleClick}>
              {getTranslation(lang, "inventoryUplaod")}
            </a>
          </div>
          <input
            type="file"
            accept=".xlsx, .xls"
            ref={hiddenFileInput}
            onChange={handleChange}
            style={{ display: "none" }}
          />

          {/* 파일 업로드 모달 */}
          <Modal isOpen={isOpen} onClose={onClose} isCentered>
            <ModalOverlay />
            <ModalContent className="upload-modal">
              <ModalHeader textAlign="center">
                <Box display="flex" justifyContent="center" mb={4}>
                  <FontAwesomeIcon icon={faTable} size="2x" color="#3182CE" />
                </Box>
                {getTranslation(lang, "invetoryRegisterExcelUploadTitle")}
              </ModalHeader>
              <ModalBody className="upload-modal-content">
                <Text fontSize="md">
                  {getTranslation(lang, "invetoryRegisterExcelUploadContent")}
                </Text>
              </ModalBody>
              <ModalFooter className="upload-modal-buttons">
                <Button
                  variant="outline"
                  onClick={onClose}
                  width="46%"
                  marginRight="8%" // 간격 더 넓게
                >
                  Cancel
                </Button>
                <Button
                  colorScheme="blue"
                  onClick={handleFileUploadClick}
                  width="46%"
                >
                  {getTranslation(lang, "uploadExcel")}
                </Button>
              </ModalFooter>
            </ModalContent>
          </Modal>
        </Box>

        <Box textAlign="center">
          <div className="make_jexcel" ref={jRef} />
          <Box
            className="quote_date_btns"
            style={{ margin: "10px auto 0", height: "50px" }}
          >
            {" "}
            <Text textAlign="left">
              - {getTranslation(lang, "copyNpasteInventory")}
            </Text>
          </Box>

          <div className="buyer_request_submit_btns">
            {hide == 1 ? (
              <Button
                onClick={() => _handleInventoryInquiry()}
                className="buyer_request_submit_btn"
              >
                {getTranslation(lang, "inventoryTitle")}
              </Button>
            ) : (
              <Box margin="20px 0px" width="200px" height="60px" />
            )}
          </div>
        </Box>
      </Box>
    </>
  );
}
