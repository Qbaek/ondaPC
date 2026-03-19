import styles from "../../../styles/Home.module.css";
import { Text, Input, Button, Box } from "@chakra-ui/react";
import React, { useState, useCallback } from "react";
import BaseLayout from "../../../components/base_layout_global";
import Swal from "sweetalert2";
import { sendEmailEnglish } from "../../../provider/auth";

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
      const result = await sendEmailEnglish(email);
      // 팝업이 뜨고 이동할 것
      if (result === true) {
        window.location.replace("/");
      }
    } else {
      Swal.fire("Please enter your email address.");
    }
    return;
  };

  return (
    <BaseLayout>
      <Box className="base_container">
        <Box className="req-password__base">
          <Text className="req-password__title_en">Reset Password</Text>
          <Text className="req-password__title_ex">
            Enter the email address that you would like to reset the password.
          </Text>
          <Box className="req-password__box flex-column-center">
            <Text width="300px">Email Address</Text>
            <Input
              className="req-password__input"
              name="email"
              placeholder="example@ondaparts.com"
              onChange={_handleChange}
            />
            <Button className="req-password__btn" onClick={_handleSubmit}>
              Send Instruction
            </Button>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
