import {
  Text,
  Input,
  Button,
  Checkbox,
  Stack,
  Center,
  Link,
  Box,
  Wrap,
  WrapItem,
  InputGroup,
  InputRightElement,
  IconButton,
} from "@chakra-ui/react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import BaseLayout from "../../components/base_layout";
import React, { useState, useCallback, useEffect } from "react";
import { authLogin, decodeTokenParameter } from "../../provider/auth";
import { SetToken, SetCookie, GetCookie } from "../../provider/common";
import { useRouter } from "next/router";
import Swal from "sweetalert2";
import GoogleLoginButton from "../../components/google/google_login";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const { before } = router.query;
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const checkLogin = async () => {
      if ((await GetCookie("isOndaPartsLogin")) === "1") {
        window.location.replace("/dashboard");
      }
    };
    checkLogin();

    // 🔽 이메일 쿼리 파라미터가 있을 경우 자동 입력
    if (router.query.email) {
      setEmail(String(router.query.email));
    }
  }, [before, router.query.email]);

  // Google 로그인 성공 핸들러
  const handleGoogleLoginSuccess = (user) => {
    console.log("Google 로그인 성공:", user);
    // 필요에 따라 rediect 처리  대쉬보드로 이동
  };
  // 로그인 버튼 함수
  const _handleSubmit = async () => {
    //로그인 검증하는 로딩하는 부분 띄우기
    //중복 클릭 방지등
    setIsLoading(true);
    //로그인 빈칸 검증
    if (email !== "" || password !== "") {
      const auth = await authLogin(email.trim(), password.trim());
      if (auth.status === 201) {
        await setIsLoading(true);
        await SetToken(auth.access_token);
        await SetCookie("isOndaPartsLogin", 1);

        const country_code = await getCountryCode(auth.access_token);
        const user = await getUserRole(auth.access_token);
        const user_role = user.role;

        const userData = {
          username: user.name,
          companyname: user.company_name,
        };

        await SetCookie("ondapartsData", JSON.stringify(userData));

        //장바구니 숫자 최신화
        if (before == null) {
          if (country_code === "KR") {
            if (user_role === "seller") {
              window.location.replace("/dashboard");
            }
            if (user_role === "buyer") {
              window.location.replace("/dashboard");
            }
          } else {
            if (user_role === "seller") {
              window.location.replace("/en/dashboard");
            }
            if (user_role === "buyer") {
              window.location.replace("/en/dashboard");
            }
          }
        } else {
          // 이전페이지로 이동
          window.location.replace(before);
        }
      } else {
        setIsLoading(true);
        if (auth.sns === "sns") {
          Swal.fire("구글로 로그인해주세요.");
        } else {
          Swal.fire("잘못된 비밀번호 혹은 이메일을 입력하셨습니다.");
        }
      }
    } else {
      Swal.fire("로그인 정보를 입력하세요");
    }
  };

  const getCountryCode = async (access_token) => {
    const result = await decodeTokenParameter(access_token);
    return result.payload.country_code;
  };

  const getUserRole = async (access_token) => {
    const result = await decodeTokenParameter(access_token);
    return result.payload;
  };

  const keyPressLogin = (e) => {
    if (e.key === "Enter") {
      _handleSubmit();
    }
  };

  // input state 함수
  const handleEmail = useCallback((e) => {
    setEmail(e.target.value);
  });
  const handlepassword = useCallback((e) => {
    setPassword(e.target.value);
  });
  return (
    <BaseLayout>
      <Box width="400px!important" margin="0 auto">
        {/* <form onSubmit={onFormSubmit}> */}
        <Stack spacing={1} width={400} marginTop={20}>
          <Text>아이디(이메일)</Text>
          <Input
            variant="outline"
            id="id"
            name="email"
            placeholder="example@ondaparts.com"
            marginTop="2"
            padding="6"
            value={email}
            onChange={handleEmail}
            onKeyPress={keyPressLogin}
          />
        </Stack>
        <Stack spacing={1} width={400} marginTop={5}>
          <Text>비밀번호</Text>
          <InputGroup>
            <Input
              variant="outline"
              placeholder="비밀번호 입력"
              id="password"
              name="password"
              padding="6"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={handlepassword}
              onKeyPress={keyPressLogin}
            />
            <InputRightElement style={{ paddingTop: "10px" }}>
              <IconButton
                h="1.75rem"
                size="sm"
                variant="ghost"
                onClick={() => setShowPassword(!showPassword)}
                icon={showPassword ? <FaEye /> : <FaEyeSlash />}
                aria-label={showPassword ? "Hide password" : "Show password"}
              />
            </InputRightElement>
          </InputGroup>
        </Stack>
        <Checkbox
          size="md"
          colorScheme="red"
          marginRight="5"
          borderColor="gray.300"
          paddingTop="3"
        >
          자동로그인
        </Checkbox>
        <Stack spacing={4} direction="row" align="center">
          <Button
            className="sign_in_btn"
            size="lg"
            width="100%"
            padding="7"
            marginTop={5}
            fontSize="16"
            letterSpacing="-1px"
            onClick={() => _handleSubmit()}
            onKeyPress={() => keyPressLogin()}
            // bg="#2D2E49"
            bg="#3182ce"
            color="#fff"
          >
            로그인
          </Button>
        </Stack>
        <Stack spacing={4} direction="row" align="center" mt={3}>
          {" "}
          <GoogleLoginButton
            onSuccess={handleGoogleLoginSuccess}
            language="ko"
          />
        </Stack>
        <Center bg="fff" h="50" color="000">
          <Link
            href="/auth/req_password"
            marginRight="5px"
            className="login_forget_btn"
          >
            {" "}
            비밀번호 재설정
          </Link>{" "}
          |{" "}
          <Link
            href="/board/register"
            marginLeft="5px"
            className="login_forget_btn"
          >
            {" "}
            회원가입
          </Link>
        </Center>
      </Box>
    </BaseLayout>
  );
}
