import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import jspreadsheet from "jspreadsheet-ce";
import "../../node_modules/jexcel/dist/jexcel.css";
import {
  Box,
  Button,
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
  Textarea,
  FormControl,
  FormLabel,
  Input,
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
  translations,
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";

// Import necessary styles for DatePicker
import "tui-grid/dist/tui-grid.min.css";
import "tui-date-picker/dist/tui-date-picker.css";
import "tui-time-picker/dist/tui-time-picker.css";
import "axios-progress-bar/dist/nprogress.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import ProgressModal from "../common/ProgressModal";

export default function Jexcel({ isAgree, user, isGuest, isLogin }) {
  const [hide, setHide] = useState(1);
  const [combine, setCombine] = useState(1);
  const router = useRouter();
  const lang = detectLanguage(router);
  const { query } = router;
  // 프로그레스바 정의
  const [isProgressOpen, setProgressOpen] = useState(false);
  const [progressValue, setProgressValue] = useState(0);

  // Add state for component count
  const [componentCount, setComponentCount] = useState(0);

  // Add state for delivery date
  const [deliveryDate, setDeliveryDate] = useState(new Date());

  // Add state for additional comments
  const [comments, setComments] = useState("");

  const jRef = useRef(null);
  const options = {
    data: [[query.it_name, query.manufacturer, query.stock]],
    columns: [
      { type: "text", title: getTranslation(lang, "partnumber"), width: 312 },
      {
        type: "text",
        title: getTranslation(lang, "marketplaceManufcaturer"),
        width: 312,
      },
      { type: "text", title: getTranslation(lang, "quantity"), width: 312 },
      { type: "text", title: getTranslation(lang, "targetPrice"), width: 312 },
    ],
    style: {
      A: "background-color: orange;",
      C: "background-color: orange;",
    },
    minDimensions: [4, 10],
    onchange: (instance, cell, x, y, value) => {
      // Update component count when the spreadsheet changes
      updateComponentCount();
    },
  };

  const { isOpen, onOpen, onClose } = useDisclosure();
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

    // 1. 모달 먼저 열기
    setProgressValue(0);
    setProgressOpen(true);

    // 2. Progress 증가 시작
    const interval = setInterval(() => {
      setProgressValue((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 5;
      });
    }, 100);

    // 3. 응답 후 실행할 함수
    const finalize = (message, esId) => {
      setProgressOpen(false); // 모달 닫기
      setTimeout(() => {
        alert(message);
        window.location.href =
          lang === "en"
            ? `/en/purchase/detail?es_id=${Number(esId)}`
            : `/purchase/detail?es_id=${Number(esId)}`;
        setHide(1);
        return;
      }, 200); // 모달 닫힌 뒤 alert 실행
    };

    const url = process.env.ONDA_API_URL + `/api/excel/upload/buyer/quotation`;
    const option = {
      method: "POST",
      headers: {
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
      body: formData,
    };

    fetch(url, option)
      .then((response) => {
        // 먼저 HTTP 응답이 성공적인지 확인
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        // 응답을 JSON으로 파싱
        return response.json();
      })
      .then((data) => {
        // 2초 대기 후 finalize 실행
        return new Promise((resolve) => setTimeout(resolve, 2000)).then(() => {
          finalize(getTranslation(lang, "quotationRequestSuccess"), data.data);
        });
      })
      .catch((error) => {
        console.error("Error:", error);
        // 에러 처리
      });
  };

  useEffect(() => {
    if (!jRef.current.jspreadsheet) {
      // URL에서 가져온 partnumber를 사용하도록 데이터 배열 수정
      const initialData = [[query.partnumber || "", "", "", ""]];

      const updatedOptions = {
        ...options,
        data: initialData,
        contextMenu: () => false, // 우클릭 메뉴 제거
      };

      // Add global styles
      jspreadsheet(jRef.current, updatedOptions);

      const style = document.createElement("style");
      style.innerHTML = `
        /* Selection button styles */
        .jexcel_selectall {
          background-color: #3182ce !important;
          color: white !important;
        }
        
        /* Header column styles */
        .jexcel > thead > tr > td {
          background-color: #3182ce !important;
          color: white !important;
          font-weight: bold !important;
        }
        
        /* Row number styles */
        .jexcel > tbody > tr > td.jexcel_row {
          background-color: #3182ce !important;
          color: white !important;
          font-weight: bold !important;
        }
        
        /* DatePicker styles */
        .react-datepicker-wrapper {
          display: inline-block;
          vertical-align: middle;
        }
        
        .date-input-container {
          display: flex;
          align-items: center;
        }
        
        .date-input {
          height: 38px;
          padding: 8px 12px;
          border: 1px solid #E2E8F0;
          border-radius: 4px;
          background-color: white;
        }
      `;
      document.head.appendChild(style);

      // Initial component count
      updateComponentCount();
    }
  }, [options]);

  // Function to update component count
  const updateComponentCount = () => {
    if (jRef.current && jRef.current.jspreadsheet) {
      const data = jRef.current.jspreadsheet.getData();
      // Count non-empty rows (rows where partnumber has a value)
      const count = data.filter((row) => row[0] && row[0].trim() !== "").length;
      setComponentCount(count);
    }
  };

  // Handle comments change
  const handleCommentsChange = (e) => {
    const value = e.target.value;
    setComments(value);
  };

  // Add row
  const addRow = () => {
    jRef.current.jexcel.insertRow();
  };

  // Remove row
  const removeRow = () => {
    jRef.current.jexcel.deleteRow();
    // Update component count after removing a row
    setTimeout(updateComponentCount, 50);
  };

  // Redo
  const redo = () => {
    jRef.current.jexcel.redo();
    // Update component count after redo
    setTimeout(updateComponentCount, 50);
  };

  // Undo
  const undo = () => {
    jRef.current.jexcel.undo();
    // Update component count after undo
    setTimeout(updateComponentCount, 50);
  };

  // Quote registration
  const _handleQuoteInquiry = async () => {
    const axios = require("axios").default;

    // SNS 회원가입인 경우 회사정보가 제대로 입력되었는지 체크 한다.
    const getMemberCompanyUrl =
      process.env.ONDA_API_URL + "/api/partner/submitEmployeeApplication";
    const res = await axios.get(getMemberCompanyUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    const company = res.data.company;
    // 국가 코드가 없는 경우 체크하는걸로 변경
    if (!company.country_code) {
      alert(getTranslation(lang, "quotationRequestCheckSNS"));
      window.location.href =
        lang === "en" ? `/en/mypage/company` : `/mypage/company`;
      return;
    }

    // Transform array data to objects for server
    const datas = jRef.current.jspreadsheet.getData().map((arr) => {
      let obj = {};
      obj["partnumber"] = arr[0];
      obj["manufacturer"] = arr[1];
      obj["quantity"] = arr[2];
      // Add null for target price if empty
      obj["target_price"] = arr[3] === "" ? null : arr[3];
      return obj;
    });

    // Filter out items without a part number
    const filteredData = datas.filter((e) => {
      // Remove commas from quantity
      let comma = /,/gi;
      e.quantity = e.quantity.replace(comma, "");
      return (
        e.partnumber !== null &&
        e.partnumber !== undefined &&
        e.partnumber !== ""
      );
    });

    // Validation for part number and quantity
    if (filteredData.length == 0) {
      alert(getTranslation(lang, "enterPartNumber"));
      setHide(1);
      return;
    }

    for (let e of filteredData) {
      if (e.partnumber == null || e.partnumber == "") {
        alert(getTranslation(lang, "enterPartNumber"));
        setHide(1);
        return;
      }
      if (e.manufacturer == null || e.manufacturer == "") {
        alert(getTranslation(lang, "enterBrand"));
        setHide(1);
        return;
      }
      if (e.quantity == null || e.quantity == "") {
        alert(getTranslation(lang, "enterQuantity"));
        setHide(1);
        return;
      }
    }

    // Prepare data for quote submission
    const makeBody = {
      quoteDatas: [],
      delivery_date: deliveryDate
        ? deliveryDate.toISOString().split("T")[0]
        : null,
      additional_comments: comments,
    };

    for (const row of filteredData) {
      makeBody.quoteDatas.push({
        it_id: null,
        it_name: row.partnumber,
        it_brand: row.manufacturer,
        it_maker: null,
        qty: Number(row.quantity),
        target_price: Number(row.target_price),
      });
    }

    const ondaPcToekn = await GetCookie("ondaPcToken");

    try {
      // 1. 모달 먼저 열기
      setProgressValue(0);
      setProgressOpen(true);

      // 2. Progress 증가 시작
      const interval = setInterval(() => {
        setProgressValue((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 5;
        });
      }, 100);

      // 3. 응답 후 실행할 함수
      const finalize = (message, result) => {
        setProgressOpen(false); // 모달 닫기
        setTimeout(() => {
          alert(message);
          window.location.href =
            lang === "en"
              ? `/en/purchase/detail?es_id=${Number(result.data.data)}`
              : `/purchase/detail?es_id=${Number(result.data.data)}`;
          setHide(1);
          return;
        }, 200); // 모달 닫힌 뒤 alert 실행
      };

      // Submit the quote request
      const result = await axios.post(
        process.env.ONDA_API_URL +
          "/api/quotebasket/ondaparts/createRFQOndaparts",
        makeBody,
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ` + ondaPcToekn,
          },
        }
      );
      await new Promise((res) => setTimeout(res, 2000)); // 2초 대기
      if (result.data.status === 200) {
        finalize(getTranslation(lang, "quotationRequestSuccess"), result);
      } else {
        alert(getTranslation(lang, "quotationRequestFailed"));
        setProgressOpen(false); // 모달 닫기
        return;
      }
    } catch (e) {
      alert(getTranslation(lang, "quotationRequestFailed"));
      setProgressOpen(false); // 모달 닫기
      return;
    }
    setHide(1);
    return;
  };

  return (
    <>
      <Box>
        <Box className="quote_top_btns">
          <Box className="quote_btns_lft">
            <button onClick={undo} bg="#3182ce" color="white" borderRadius="md">
              <FontAwesomeIcon icon={faUndo} size="sm" />
            </button>
            <button onClick={redo} bg="#3182ce" color="white" borderRadius="md">
              <FontAwesomeIcon icon={faRedo} size="sm" />
            </button>
            <button onClick={addRow} bg="#3182ce" borderRadius="md">
              <FontAwesomeIcon icon={faPlus} size="sm" />
            </button>
            <button onClick={removeRow} bg="#3182ce" borderRadius="md">
              <FontAwesomeIcon icon={faMinus} size="sm" />
            </button>
          </Box>
          <Box className="quote_btns_rt">
            <a
              href={`${process.env.ONDA_API_URL}/api/excel/download/quotation/uploadQuotationXlsSample`}
              alt="재고 엑셀 예시 다운로드"
            >
              {getTranslation(lang, "inventoryUplaodTemplate")}
            </a>
            <a href="#" onClick={handleClick}>
              {getTranslation(lang, "inventoryUplaod")}
            </a>
            <input
              type="file"
              accept=".xlsx, .xls"
              ref={hiddenFileInput}
              onChange={handleChange}
              style={{ display: "none" }}
            />
          </Box>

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
        <Box className="quote_jexcel">
          <div className="create_jexcel" ref={jRef} />
        </Box>
        <Box
          className="quote_date_btns"
          style={{ margin: "0 auto", height: "50px" }}
        >
          <Flex direction="column" padding="10px 0">
            <Text>- {getTranslation(lang, "copyNpaste")}</Text>
            <Text>- {getTranslation(lang, "createRfqWarningEx")}</Text>
          </Flex>
        </Box>

        {/* Additional Comments - matching grid width */}
        <Box mt={6} width="100%" className="quote_text_area">
          <FormControl>
            <div>
              <FormLabel
                fontWeight="bold"
                style={{
                  width: "200px",
                  float: "left",
                  paddingTop: "10px",
                }}
              >
                <Text fontWeight="bold" mr={2}>
                  {getTranslation(lang, "createRfqComments")}:
                </Text>
              </FormLabel>
              <Flex
                float="right"
                alignItems="center"
                direction="row"
                flexWrap="wrap"
                className="quote_btns_rt"
              >
                <Flex alignItems="center" mr={6}>
                  <Text fontWeight="bold" mr={2}>
                    {getTranslation(lang, "createRfqComponentCount")} :{" "}
                  </Text>
                  <Badge
                    // bg="#bee3f8"
                    // color="#3182ce"
                    bg="#111"
                    color="#fff"
                    fontSize="md"
                    padding="5px 10px"
                  >
                    {componentCount}
                  </Badge>
                </Flex>

                <Flex alignItems="center">
                  <Text fontWeight="bold" mr={2}>
                    {getTranslation(lang, "createRfqDeliveryDate")} :{" "}
                  </Text>
                  <div className="quote_btns_rt_cal">
                    <Flex className="date-input-container">
                      <DatePicker
                        dateFormat="yyyy-MM-dd"
                        selected={deliveryDate}
                        onChange={(date) => setDeliveryDate(date)}
                        minDate={new Date()}
                        customInput={
                          <Input className="date-input" width="160px" />
                        }
                      />
                    </Flex>
                  </div>
                </Flex>
              </Flex>
            </div>

            <Textarea
              value={comments}
              onChange={handleCommentsChange}
              placeholder={getTranslation(lang, "createRfqCommentsPlaceHolder")}
              size="md"
              maxLength={255}
              rows={4}
              width="100%"
              borderRadius="0 !important"
              mt={3}
            />
          </FormControl>
        </Box>

        <Box
          textAlign="center"
          mt={6}
          className="buyer_request_submit_btns create_submit_btns"
        >
          {hide == 1 ? (
            <Button
              onClick={() => _handleQuoteInquiry()}
              bg="#3182ce"
              color="white"
              _hover={{ bg: "#2b6cb0" }}
              px={8}
              py={6}
              fontSize="md"
            >
              {getTranslation(lang, "submitRfq")}
            </Button>
          ) : (
            <Box margin="20px 0px" width="200px" height="60px" />
          )}
        </Box>
      </Box>
      <ProgressModal
        isOpen={isProgressOpen}
        onClose={() => setProgressOpen(false)}
        progressValue={progressValue}
        message={getTranslation(lang, "processing")}
      />
    </>
  );
}
