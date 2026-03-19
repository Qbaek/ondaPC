import styles from "../../styles/Home.module.css";
import { Text, Input, Button, Box } from "@chakra-ui/react";
import React, { useState, useCallback } from "react";
import BaseLayout from "../../components/base_layout";

import { sendEmail } from "../../provider/auth";
import Swal from "sweetalert2";
export default function AuthReqPassword() {
  const [email, setEmail] = useState("");

  // input 상태 함수
  const _handleChange = useCallback((e) => {
    const { name, value } = e.target;
    switch (name) {
      case "email":
        setEmail(value);
        break;
    }
  });

  // 이메일 보내는 실행 함수
  const _handleSubmit = async () => {
    if (email !== "") {
      const result = await sendEmail(email);
      // 팝업이 뜨고 이동할 것
      if (result === true) {
        window.location.replace("/ko");
      }
    } else {
      Swal.fire("이메일을 입력해주세요");
    }
    return;
  };

  return (
    <BaseLayout>
      <Box className="base_container">
        <Box className="req-password__base">
          <Text className="req-password__title">비밀번호 재설정</Text>
          <Box className="req-password__box flex-column-center">
            <Text width="300px">이메일</Text>
            <Input
              className="req-password__input"
              name="email"
              placeholder="example@ondaparts.com"
              onChange={_handleChange}
            />
            <Button className="req-password__btn" onClick={_handleSubmit}>
              비밀번호 재설정 링크 보내기
            </Button>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
