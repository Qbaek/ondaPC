import styles from "../../styles/Home.module.css";
import { Text, Input, Button, Box, Link } from "@chakra-ui/react";
import React, { useState, useCallback, useEffect } from "react";
import BaseLayout from "../../components/base_layout";
import { GetCookie, SetCookie } from "../../provider/common";
import { decodeToken } from "../../provider/auth";
import Swal from "sweetalert2";
const axios = require("axios").default;

export default function AuthReqPassword() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");

  // input 상태 함수
  const _handlePassword = useCallback((e) => {
    setPassword(e.target.value);
  });

  const _handleEnter = async (e) => {
    if (e.key === "Enter") {
      _handleSubmit();
    }
  };

  // 이메일 보내는 실행 함수
  const _handleSubmit = async () => {
    let URL = process.env.ONDA_API_URL + `/api/partner/checkPassword`;
    let body = {
      email: id,
      password: password,
    };

    const res = await axios.post(URL, body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (res.data.status === 200) {
      Swal.fire(
        res.data.msg
      ).then((result) => {
        if (result.isConfirmed) {
          SetCookie("isConfirmPassword", 1);
          window.location.href = "/mypage/info";
        }
      });
    } else {
      Swal.fire(res.data.msg);
    }
  };

  const loadEmail = async () => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.id;

    setId(quotationInfoId);
  };

  useEffect(() => {
    loadEmail();
  });

  return (
    <BaseLayout>
      <Box className="base_container">
        <Box className="req-password__base">
          <Text className="req-password__title">비밀번호 재확인</Text>
          <Box className="req-password__box flex-column-center">
            <Text width="300px">이메일</Text>
            <Text width="300px" m="10px" fontWeight="bold">
              {id}
            </Text>
            <Text width="300px">비밀번호</Text>
            <Input
              type="password"
              className="req-password__input"
              name="password"
              value={password}
              onChange={_handlePassword}
              onKeyPress={_handleEnter}
              placeholder="현재 비밀번호를 입력하세요"
            />
            <Button className="req-password__btn" onClick={_handleSubmit}>
              확인
            </Button>
            <Link
              href="/auth/login"
              style={{
                background: "#eee",
                color: "#444",
                textAlign: "center",
                borderRadius: "5px",
                fontWeight: "bold",
                lineHeight: "2",
              }}
              w="300px"
              h="35px"
              mt="10px"
            >
              취소
            </Link>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
