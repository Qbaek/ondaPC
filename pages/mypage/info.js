/* eslint-disable react/jsx-no-duplicate-props */
import {
  Box,
  Text,
  Input,
  Button,
  Stack,
  Center,
  Heading,
  Flex,
  Link,
} from "@chakra-ui/react";

import BaseLayout from "../../components/base_layout";
import { GetCookie } from "../../provider/common";
import { decodeToken } from "../../provider/auth";
import React, { useState, useEffect, useCallback } from "react";
import { useHistory } from "react-router-dom";
import { isMemberCheck, isConfirmPassword } from "../../provider/auth";
import Swal from "sweetalert2";
// 전역변수
const axios = require("axios").default;
const MASTER_URL = process.env.MASTER_URL;

export default function MypageInfo() {
  const [token, setToken] = useState("");

  const [passWord, setPassWord] = useState("");
  const [confirmPassWord, setConfirmPassWord] = useState("");

  // 회원정보 설정
  const [id, setId] = useState("");
  const [phone, setPhone] = useState("");
  const [assign, setAssign] = useState("");
  const [check, setCheck] = useState("N");
  let history = useHistory();

  async function loadInfoData() {
    const beforeConfirmPassword = await isConfirmPassword();
    if (beforeConfirmPassword === false) {
      window.location.href = `/auth/confirm_password`;
    }
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const quotationInfoId = tokenInfo.payload.id;

    let url = process.env.ONDA_API_URL + "/api/partner/getMember";
    let body = {
      email: quotationInfoId,
    };
    const res = await axios.post(url, body, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    setPhone(res.data.data.tel);
    setId(res.data.data.id);
    setAssign(res.data.data.name);
  }

  // 새로 수정된 데이터를 등록하는 버튼 함수
  const _saveNewUserInfo = async () => {
    try {
      if (passWord != confirmPassWord) {
        Swal.fire("새 비밀번호와 비밀번호 확인이 일치하지 않습니다.");
        return;
      }

      if (passWord !== "" && phone !== "" && confirmPassWord !== "") {
        const URL = process.env.ONDA_API_URL + "/api/partner/updateMember";
        const result = await axios.post(
          URL,
          { email: id, name: assign, password: passWord, phone: phone },
          {
            headers: {
              "content-type": "application/json",
            },
          }
        );

        if (result.data.status === 200) {
          Swal.fire(
            "회원정보 수정이 완료되었습니다."
          ).then((result) => {
            if (result.isConfirmed) {
              window.location.reload();
            }
          });
        } else {
          Swal.fire(
            "회원정보 수정이 실패하였습니다."
          ).then((result) => {
            if (result.isConfirmed) {
              window.location.reload();
            }
          });
        }
      } else {
        Swal.fire("항목을 채워주세요");
      }
    } catch (e) {
      Swal.fire("에러 발생");
    }
  };
  // input state 함수

  const handlePhoneNum = useCallback((e) => {
    setPhone(e.target.value);
  });

  const handlePassWord = useCallback((e) => {
    setPassWord(e.target.value);
  });

  const handleConfirmPassWord = useCallback((e) => {
    setConfirmPassWord(e.target.value);
  });

  useEffect(() => {
    isMemberCheck();
    loadInfoData();
  }, []);

  return (
    <BaseLayout>
      <Box className="center">
        <Flex
          color="white"
          templateRows="repeat(2, 1fr)"
          templateColumns="repeat(5, 1fr)"
          gap={4}
        >
          <Box width="20px" />

          <Box p="" bg="">
            <Box bg="white" w="100%" p={4} color="black">
              <Heading as="h4" size="lg" color="#333" letterSpacing="-2px">
                비밀번호 변경
              </Heading>
              <Text fontSize="md" marginTop="5">
                비밀번호를 수정하신 후 비밀번호 변경 버튼을 눌러주세요.
              </Text>

              <Stack spacing={1} width="95%" marginTop={10}>
                <Text>아이디(이메일)</Text>
                <Input
                  variant="outline"
                  id="id"
                  name="id"
                  placeholder={id}
                  borderColor="#ccc"
                  marginTop="2"
                  padding="6"
                  background="#eee"
                  value={id}
                  isDisabled
                />
              </Stack>

              <Stack spacing={1} width="95%" marginTop={5}>
                <Text>성명</Text>
                <Input
                  variant="outline"
                  id="id"
                  name="name"
                  borderColor="#ccc"
                  background="#eee"
                  marginTop="2"
                  padding="6"
                  value={assign}
                  isDisabled
                />
              </Stack>

              <Stack spacing={1} width="95%" marginTop={5}>
                <Text>연락처</Text>
                <Input
                  borderColor="#ccc"
                  background="#eee"
                  marginTop="2"
                  padding="6"
                  value={phone}
                  onChange={handlePhoneNum}
                  isDisabled
                />
              </Stack>

              {/* =======비밀번호 변경 미구현====== */}
              <Stack spacing={1} width="95%" marginTop={5}>
                <Text>새 비밀번호 </Text>
                <Input
                  type="password"
                  variant="outline"
                  id="id"
                  name="email"
                  borderColor="#ccc"
                  marginTop="2"
                  padding="6"
                  placeholder="새 비밀번호"
                  value={passWord}
                  onChange={handlePassWord}
                />
              </Stack>

              <Stack spacing={1} width="95%" marginTop={5}>
                <Text>새 비밀번호 확인</Text>
                <Input
                  type="password"
                  variant="outline"
                  id="id"
                  name="email"
                  placeholder="새 비밀번호 확인"
                  borderColor="#ccc"
                  marginTop="2"
                  padding="6"
                  value={confirmPassWord}
                  onChange={handleConfirmPassWord}
                />
              </Stack>

              <Stack spacing={1} width="95%" marginTop={5}>
                <Button
                  size="lg"
                  width="100% !important"
                  padding="7"
                  marginTop={5}
                  fontSize="16"
                  letterSpacing="-1px"
                  onClick={_saveNewUserInfo}
                  className="req-password__btn"
                >
                  비밀번호 변경
                </Button>
              </Stack>

              <Stack spacing={1} width="95%" marginTop={5}>
                <Link
                  size="lg"
                  width="100%"
                  padding="7"
                  marginTop={5}
                  fontSize="16"
                  letterSpacing="-1px"
                  href="/auth/confirm_password"
                  style={{
                    height: "49px",
                    borderRadius: "5px",
                    fontWeight: "bold",
                    color: "#444",
                    textAlign: "center",
                    display: "block",
                    padding: "13px 0",
                    background: "#eee",
                    width: "100% !important",
                  }}
                >
                  취소
                </Link>
              </Stack>
            </Box>
            <Center bg="white" w="90%" h="" color="#555" mt="10"></Center>
          </Box>
        </Flex>
      </Box>
    </BaseLayout>
  );
}
