import { Text, Input, Button, Box } from "@chakra-ui/react";
import React, { useState, useCallback, useEffect } from "react";
import BaseLayout from "../../../components/base_layout_global";
import { useRouter } from "next/router";
import { setNewPassword } from "../../../provider/auth";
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
      Swal.fire("Your password has been changed. \nRedirecting to login.").then(
        (result) => {
          if (result.isConfirmed) {
            window.location.href = `/en`;
          }
        }
      );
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
      Swal.fire("Please enter the password you wish to change.");
      return;
    }

    if (password1 !== password2) {
      Swal.fire("Passwords do not match. Please try again.");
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

    let URL = process.env.ONDA_API_URL + "/api/partner/updatePasswordEnglish";
    const res = await axios.post(URL, form, {
      headers: {
        "content-type": "application/json",
      },
    });

    if (res.data.status === 200) {
      Swal.fire(res.data.msg).then((result) => {
        if (result.isConfirmed) {
          window.location.href = `/en/auth/login`;
        }
      });
    }
  };

  useEffect(() => {
    loadInfo();
  }, []);

  return (
    <BaseLayout>
      <Box className="base_container">
        <Box className="req-password__base">
          <Text className="req-password__title">Reset Password</Text>
          <Box className="req-password__box flex-column-center">
            <Input
              className="req-password__input"
              placeholder="Please enter a password"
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
              placeholder="Please enter your password again"
              value={password2}
              type="password"
              name="password2"
              onChange={_handleChange}
            />
            <Button className="req-password__btn" onClick={_changePassword}>
              Save Changes and Sign-In
            </Button>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
