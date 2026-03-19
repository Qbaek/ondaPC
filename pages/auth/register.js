/* eslint-disable @next/next/no-html-link-for-pages */
import Head from "next/head";
import Image from "next/image";
import styles from "../../styles/Home.module.css";
import {
  Text,
  Input,
  Button,
  Checkbox,
  Stack,
  Center,
  Box,
} from "@chakra-ui/react";
import React, { useState, useCallback, useEffect } from "react";
import BaseLayout from "../../components/base_layout";
import { signUp } from "../../provider/auth";
import { SetToken, SetCookie } from "../../provider/common";
import Link from "next/link";
import Swal from "sweetalert2";
export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password1, setPassword1] = useState("");
  const [password2, setPassword2] = useState("");
  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isAgree, setIsAgree] = useState(0);
  const [emailHidden, setEmailHidden] = useState(true);
  const [nameHidden, setNameHidden] = useState(true);
  const [passwordHidden, setPasswordHidden] = useState(true);
  const [agreedHidden, setAgreedHidden] = useState(true);
  const [checkMatchPass, setCheckMatchPass] = useState(true);

  useEffect(() => {
    if (password1 !== password2) {
      setCheckMatchPass(false);
    } else {
      setCheckMatchPass(true);
    }
  }, [password2]);

  const _handleChange = useCallback((e) => {
    const { name, value } = e.target;
    switch (name) {
      case "name":
        setName(value);
        break;
      case "email":
        setEmail(value);
        break;
      case "password1":
        setPassword1(value);
        break;
      case "password2":
        setPassword2(value);
        break;
      case "companyName":
        setCompanyName(value);
        break;
    }
  });

  // 동의박스
  const handleAgree = useCallback((e) => {
    let checked = e.target.checked;

    // 체크되어있으면 추가
    if (checked === true) {
      setIsAgree(1);
    } else {
      setIsAgree(0);
    }
  });

  // 로그인 버튼 함수
  const _handleSubmit = async () => {
    setNameHidden(true);
    setPasswordHidden(true);
    setEmailHidden(true);

    //로그인 검증하는 로딩하는 부분 띄우기
    //중복 클릭 방지등
    setIsLoading(true);
    //로그인 빈칸 검증
    // && password1 !== "" && password2 !== "" && email !== "" && isAgree === 1
    switch ("") {
      case email:
        setEmailHidden(false);
        return;
      case password1:
        setPasswordHidden(false);
        return;
      case password2:
        setPasswordHidden(false);
        return;
      case name:
        setNameHidden(false);
        return;
    }
    if (isAgree === 0) {
      setAgreedHidden(false);
      return;
    }
    //비밀번호가 2개가 같은지 검증띄우기
    if (password1 !== password2) {
      Swal.fire("비밀번호가 다릅니다.");
      return false;
    }

    // 회원가입 통신
    const auth = await signUp(
      email.trim(),
      password1.trim(),
      name.trim(),
      companyName.trim()
    );
    if (!auth) {
      return;
    }

    if (auth.status === 201) {
      setIsLoading(true);
      SetToken(auth.access_token);
      SetCookie("isOndaPartsLogin", 1);
      window.location.replace("/");
    } else {
      setIsLoading(false);
      Swal.fire(auth.msg);
    }
  };
  const keyPressRegister = (e) => {
    if (e.key === "Enter") {
      _handleSubmit();
    }
  };
  return (
    <BaseLayout>
      <Box className="base_container" w="400px!important" marginBottom={20}>
        <Box>
          <Text
            style={{
              display: "block",
              fontWeight: "bold",
              fontSize: "1.875rem",
              marginTop: "35px",
            }}
          >
            회원가입
          </Text>
        </Box>

        <Stack spacing={1} marginTop={5}>
          <Text>업체명</Text>
          <Input
            variant="outline"
            placeholder="회사명을 입력해주세요."
            name="companyName"
            padding="6"
            color="#333"
            onChange={_handleChange}
            onKeyPress={keyPressRegister}
          />
        </Stack>
        <Stack spacing={1} marginTop={5}>
          <Text>업체주소지</Text>
          <Input
            variant="outline"
            placeholder="회사명을 입력해주세요."
            name="companyName"
            padding="6"
            color="#333"
            onChange={_handleChange}
            onKeyPress={keyPressRegister}
          />
        </Stack>
        <Stack spacing={1} marginTop={10}>
          <Text>연락처 *</Text>
          <Input
            variant="outline"
            placeholder=""
            name="email"
            padding="6"
            color="#333"
            onChange={_handleChange}
            onKeyPress={keyPressRegister}
          />
        </Stack>
        {emailHidden ? "" : <Box color="red">이메일을 입력해주세요.</Box>}
        <Stack spacing={1} marginTop={10}>
          <Text>이메일 *</Text>
          <Input
            variant="outline"
            placeholder="example@ondaparts.co.kr"
            name="email"
            padding="6"
            color="#333"
            onChange={_handleChange}
            onKeyPress={keyPressRegister}
          />
        </Stack>
        {emailHidden ? "" : <Box color="red">이메일을 입력해주세요.</Box>}

        <Checkbox
          size="md"
          marginRight="5"
          borderColor="gray.300"
          paddingTop="3"
          value={isAgree}
          onChange={handleAgree}
        >
          서비스의{" "}
          <a
            href="/policy/service"
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            이용약관
          </a>{" "}
          및{" "}
          <a
            href="/policy/privacy"
            className="link"
            target="_blank"
            rel="noopener noreferrer"
          >
            개인정보
          </a>{" "}
          취급방침에 동의합니다.
        </Checkbox>
        {agreedHidden ? "" : <Box color="red">서비스에 동의해주세요.</Box>}
        <Stack spacing={4} marginTop={5} direction="row" align="center">
          <Button
            className="register_btn "
            size="lg"
            width="100%"
            padding="6=7"
            marginTop={5}
            fontSize="16"
            letterSpacing="-1px"
            onClick={_handleSubmit}
            onKeyPress={keyPressRegister}
          >
            회원가입
          </Button>
        </Stack>
        <Center bg="fff" h="50" color="000">
          이미 회원이신가요?
          <a href="/auth/login" className="link">
            <Text> &nbsp;로그인</Text>
          </a>
        </Center>
      </Box>
    </BaseLayout>
  );
}
