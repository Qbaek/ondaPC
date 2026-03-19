import { Text, Input, Button, Box } from "@chakra-ui/react";
import React, { useState, useCallback, useEffect } from "react";
import BaseLayout from "../../components/base_layout";
import { useRouter } from "next/router";
import { setNewPassword } from "../../provider/auth";
import Swal from "sweetalert2";
const axios = require("axios").default;

export default function AuthReqPassword() {
  const router = useRouter();
  const { email, key } = router.query;
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");

  const loadInfo = async () => {
    const emailWord = window.location.search.split("?email=");
    const emailWordDeleteKey = emailWord[1].split("&key=");

    const key = emailWordDeleteKey[1];
    const email = emailWordDeleteKey[0];

    let body = {
      email: email,
      password: key,
    };

    let URL = process.env.ONDA_API_URL + "/api/partner/initCheckPassword";
    const res = await axios.post(URL, body, {
      headers: {
        "content-type": "application/json",
      },
    });

    if (res.data.status === 400) {
      Swal.fire(res.data.msg).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "/"``;
        }
      });
    }
  };

  // input 상태 함수
  const _handleChange = useCallback((e) => {
    const { name, value } = e.target;
    switch (name) {
      case "email":
        setEmail(value);
        break;
      case "password1":
        setPassword1(value);
        break;
      case "password2":
        setPassword2(value);
        break;
    }
  });

  // 암호 재설정 함수
  const _changePassword = async () => {
    if (password1 == "" || password2 == "") {
      Swal.fire("변경하고자 하는 비밀번호를 입력하세요.");
      return;
    }

    if (password1 !== password2) {
      Swal.fire("비밀번호가 서로 일치하지 않습니다.");
      setPassword1("");
      setPassword2("");
      return;
    }

    const emailWord = window.location.search.split("?email=");
    const emailWordDeleteKey = emailWord[1].split("&key=");
    const email = emailWordDeleteKey[0];

    let form = {
      email: email,
      password: password1,
    };

    let URL = process.env.ONDA_API_URL + "/api/partner/updatePassword";
    const res = await axios.post(URL, form, {
      headers: {
        "content-type": "application/json",
      },
    });

    if (res.data.status === 200) {
      Swal.fire("패스워드가 변경되었습니다.\n로그인으로 이동합니다.").then(
        (result) => {
          if (result.isConfirmed) {
            window.location.href = `/auth/login`;
          }
        }
      );
    }
  };

  useEffect(() => {
    loadInfo();
  }, []);

  return (
    <BaseLayout>
      <Box className="base_container">
        <Box className="req-password__base">
          <Text className="req-password__title">비밀번호 재설정</Text>
          <Box className="req-password__box flex-column-center">
            <Input
              className="req-password__input"
              placeholder="비밀번호를 입력해주세요."
              value={password1}
              type="password"
              name="password1"
              onChange={_handleChange}
            />
            <Input
              className={
                password1 !== password2
                  ? `border-red req-password__input`
                  : "req-password__input"
              }
              placeholder="비밀번호를 한번 더 입력해주세요."
              value={password2}
              type="password"
              name="password2"
              onChange={_handleChange}
            />
            <Button className="req-password__btn" onClick={_changePassword}>
              비밀번호 재설정
            </Button>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
