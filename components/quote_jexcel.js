import React, { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import jspreadsheet from "jspreadsheet-ce";
import "../node_modules/jexcel/dist/jexcel.css";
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
} from "@chakra-ui/react";
import { GetCookie } from "../provider/common";
import { isLoginCheck } from "../provider/auth";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRedo,
  faUndo,
  faPlus,
  faMinus,
} from "@fortawesome/free-solid-svg-icons";

export default function Jexcel({ isAgree, user, isGuest, isLogin }) {
  const [hide, setHide] = useState(1);
  const [combine, setCombine] = useState(1);
  const router = useRouter();
  const { query } = router;

  const jRef = useRef(null);
  const options = {
    data: [[query.it_name, query.manufacturer, query.stock]],
    columns: [
      { type: "text", title: "*Part Number", width: 300 },
      { type: "text", title: "*Brand", width: 300 },
      { type: "text", title: "*Quantity", width: 300 },
      { type: "text", title: "Target Price", width: 300 },
    ],
    style: {
      A: "background-color: orange;",
      C: "background-color: orange;",
    },
    minDimensions: [4, 10],
  };

  useEffect(() => {
    if (!jRef.current.jspreadsheet) {
      jspreadsheet(jRef.current, options);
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
  const _handleQuoteInquiry = async () => {
    const axios = require("axios").default;

    // 배열로 된 데이터를 서버에 맞게 객체로 변환
    const datas = jRef.current.jspreadsheet.getData().map((arr) => {
      let obj = {};
      obj["partnumber"] = arr[0];
      obj["manufacturer"] = arr[1];
      obj["quantity"] = arr[2];
      // 희밍가격이 없는 경우 null 값 추가
      obj["target_price"] = arr[3] === "" ? null : arr[3];
      return obj;
    });
    // 비로그인으로 들어왔을때, 요청자 이름과, 이메일을 필수항목으로 입력하도록 하기

    if (
      user.user_name == "" ||
      user.user_name == null ||
      user.user_name == undefined
    ) {
      alert("Requester name is a required field.");
      setHide(1);
      return;
    }
    if (
      user.writer_email == "" ||
      user.writer_email == null ||
      user.writer_email == undefined
    ) {
      alert("Email is a required field.");
      setHide(1);
      return;
    }
    if (
      user.user_tel == "" ||
      user.user_tel == null ||
      user.user_tel == undefined ||
      user.user_tel == " "
    ) {
      alert("Contact Number is a required field.");
      setHide(1);
      return;
    }
    if (user.user_tel.length < 8) {
      alert("The phone number must be at least 8 characters long.");
      setHide(1);
      return;
    }
    if (isAgree == 0) {
      alert("Please agree to the Privacy Policy.");
      setHide(1);
      return;
    }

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
      alert("Please enter the Part Number.");
      setHide(1);
      return;
    }
    for (let e of filteredData) {
      if (e.partnumber == null || e.partnumber == "") {
        alert("Please enter the Part Number.");
        setHide(1);
        return;
      }
      if (e.manufacturer == null || e.manufacturer == "") {
        alert("Please enter Manufacturer.");
        setHide(1);
        return;
      }
      if (e.quantity == null || e.quantity == "") {
        alert("Please enter The Quantity.");
        setHide(1);
        return;
      }
    }

    // 견적바구니에 넣기
    const makeBody = {
      user: user,
      member_email: isGuest === false ? user.writer_email : null,
      guest_email: isGuest === true ? user.writer_email : null,
      quotation_name: user.quotation_name,
      quoteDatas: [],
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
    let token;
    const ondaPcToekn = await GetCookie("ondaPcToken");
    if (ondaPcToekn === undefined) {
      token = await GetCookie("token");
    } else {
      token = ondaPcToekn;
    }

    try {
      // 견적바구니에 넣고 견적문의까지 완료
      const result = await axios.post(
        process.env.ONDA_API_URL + "/api/quotebasket/createRFQ",
        makeBody,
        {
          headers: {
            "content-type": "application/json",
            Authorization: `Bearer ` + token,
          },
        }
      );
      if (result.data.status === 200) {
        alert("Quotation request has been successfully submitted.");

        // 회원일 때
        if (isLogin === 1) {
          window.location.href = `/customer/mypage/detail?es_id=${Number(
            result.data.data
          )}`;
          // 비회원 일때
        } else {
          window.location.href = `/customer/guest/detail?email=${
            user.writer_email
          }&p_es_id=${Number(result.data.data)}`;
        }
        // [TODO] 회원 비회원 구분하여 견적 이동까지 할 것
        setHide(1);
        return;
      } else {
        alert("Failed to submit the quotation request.1");
      }
    } catch (e) {
      alert("Failed to submit the quotation request.2");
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
        </Box>

        <Box textAlign="center">
          <div ref={jRef} />
          <Flex
            mt={4}
            justify="space-between"
            align="center"
            fontSize="sm"
            color="gray.600"
          >
            <Text color="#111">
              We will be notified through email when your RFQ is successfully
              uploaded within 24 hours.
            </Text>
          </Flex>
          {hide == 1 ? (
            <Button
              onClick={() => _handleQuoteInquiry()}
              className="buyer_request_submit_btn"
            >
              Submit RFQ
            </Button>
          ) : (
            <Box margin="20px 0px" width="200px" height="60px" />
          )}
        </Box>
      </Box>
    </>
  );
}
