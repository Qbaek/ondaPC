import {
  Box,
  Input,
  Link,
  Flex,
  Button,
  Text,
  Divider,
} from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import BaseLayout from "../../components/base_layout";
import Swal from "sweetalert2";
import { authLogin } from "../../provider/auth";
import { SetToken, SetCookie } from "../../provider/common";
import GoogleLoginButton from "../../components/google/google_login";
export default function Register() {
  //업체명
  const [companyName, setCompanyName] = useState("");
  //비밀번호
  const [memberPassword, setMemberPassword] = useState("");
  //사용자명
  const [userName, setUserName] = useState("");
  // 연락처
  const [companyNumber, setCompanyNumber] = useState("");
  // 이메일
  const [companyMail, setCompanyMail] = useState("");
  // 관심사항
  const [intereset, setInterest] = useState("");
  // 개인정보수집/동의 체크
  const [isAgree, setIsAgree] = useState("");
  // 국가 코드 선택
  const countryOptions = useMemo(() => countryList().getData(), []);
  // "Korea, Republic of"을 기본값으로 설정
  const [countryValue, setCountryValue] = useState(
    countryOptions.find((option) => option.label === "Korea, Republic of")
  );
  // 관심사항 선택 옵션 추가
  const interestOptions = [
    {
      value: "Sourcing the best price and quality for electronic components",
      label: "최적 가격과 품질의 전자부품 소싱",
    },
    {
      value: "Selling and marketing electronic components",
      label: "전자부품 판매 및 마케팅",
    },
    {
      value: "Both selling and purchasing electronic components",
      label: "전자부품 판매 및 구매 모두",
    },
  ];
  // 상태 변경 (객체 형태로 변경)
  const [interestValue, setInterestValue] = useState({
    value: "",
    label: "관심 분야를 선택해주세요",
  });

  // Custom styles for react-select
  const customStyles = {
    control: (provided) => ({
      ...provided,
      width: 280, // Select 박스의 너비를 300px로 설정
      border: "1px solid #333", // 컨트롤의 테두리를 설정
    }),
    option: (provided, state) => ({
      ...provided,
      color: state.isDisabled ? "gray" : "black", // 비활성화된 옵션은 회색, 활성화된 옵션은 검정색으로 설정
      fontWeight: state.isDisabled ? "bold" : "normal", // 비활성화된 옵션의 글자를 굵게 표시
    }),
  };

  // 데이터 담기
  const [data, setData] = useState({
    buyer_name: "",
    email: "",
    phone: "",
    company_name: "",
    category: "유통사",
    private: "Y",
    password: "",
  });

  //업체명
  const handleCompanyName = useCallback((e) => {
    data.company_name = e.target.value;
    setCompanyName(e.target.value);
    setData(data);
  });

  const handleUserName = useCallback((e) => {
    data.buyer_name = e.target.value;
    setUserName(e.target.value);
    setData(data);
  });

  //연락처
  const handleCompanyNumber = useCallback((e) => {
    data.phone = e.target.value;
    setCompanyNumber(e.target.value);
    setData(data);
  });

  const hanldeIntereset = useCallback((e) => {
    data.interested = e.target.value;
    setInterest(e.target.value);
    setData(data);
  });
  // 핸들러 수정
  const handleInterest = useCallback(
    (selectedOption) => {
      data.interested = selectedOption.value;
      setInterestValue(selectedOption);
      setData({ ...data });
    },
    [data]
  );

  //이메일
  const handleCompanyMail = useCallback((e) => {
    data.email = e.target.value;
    setCompanyMail(e.target.value);
    setData(data);
  });
  // 비밀번호
  const handleMemberPassword = useCallback((e) => {
    data.password = e.target.value;
    setMemberPassword(e.target.value);
    setData(data);
  });

  //개인정보 동의
  const handleAgree = useCallback((e) => {
    let checked = e.target.checked;

    // 체크되어있으면 추가
    if (checked === true) {
      setIsAgree(1);
    } else {
      setIsAgree(0);
    }
  });

  // 연락처 문자 체크
  const handleNumberCheck = useCallback((e) => {
    const special = /[\s\{\}\[\]\/?.,;:|\)*~`!^\_+<>@\#$%&\\\=\(\'\"]/g;
    const character = /[a-z|ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g;
    const ele = e.target;

    if (special.test(ele.value)) {
      ele.value = ele.value.replace(special, "");
      Swal.fire("특수문자는 입력할 수 없습니다.");
    } else if (character.test(ele.value)) {
      ele.value = ele.value.replace(character, "");
      Swal.fire("문자는 입력할 수 없습니다.");
    }
  });

  const changeCountryHandler = (value) => {
    setCountryValue(value);
  };

  // Google 로그인 성공 핸들러
  const handleGoogleLoginSuccess = (user) => {
    console.log("Google 로그인 성공:", user);
    // 필요에 따라 rediect 처리  대쉬보드로 이동
  };

  useEffect(() => {}, []);

  const sendEmail = async () => {
    const axios = require("axios").default;

    // if (
    //   data.company_name === undefined ||
    //   data.company_name === "" ||
    //   data.company_name === null
    // ) {
    //   Swal.fire("업체명을 입력해주세요.");
    //   return;
    // }
    // 연락처 제거
    // if (data.phone === undefined || data.phone === "" || data.phone === null) {
    //   Swal.fire("연락처를 입력해주세요.");
    //   return;
    // }
    if (data.email === undefined || data.email === "" || data.email === null) {
      Swal.fire("이메일을 입력해주세요.");
      return;
    }

    if (isAgree == 0) {
      Swal.fire("개인정보 취급방침에 동의해주세요.");
      return;
    }

    // 국가 코드와 국가명 데이터 연동에 추가 (ISO 3166 표준)
    data.country_code = countryValue.value; // 국가 코드값 KR
    data.country_name = countryValue.label; // 국가명 Korea, Republic of

    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/partner/submitEmployeeApplication`,
        data
      );
      if (res.data.status === 200) {
        // 쿠키 로그인 시도 하고 구매관리 링크 이동
        const auth = await authLogin(data.email.trim(), data.password.trim());
        if (auth.status === 201) {
          await SetToken(auth.access_token);
          await SetCookie("isOndaPartsLogin", 1);
          const userData = {
            username: res.data.employee_name,
            companyname: res.data.company_name,
          };

          await SetCookie("ondapartsData", JSON.stringify(userData));
          window.location.replace("/board/register_complete");
        }
      } else {
        // 구글계정이 있다 알려주기
        if (res.data.sns === "sns") {
          Swal.fire("구글로 로그인해주세요.");
        } else {
          // 일반회원이냐
          Swal.fire("이미 가입된 계정입니다.");
        }
      }
    } catch (e) {
      Swal.fire("회원가입에 실패하였습니다.");

      console.log(e);
    }
  };

  return (
    <BaseLayout>
      <Box className="register_page">
        <Box
          className="center sign"
          backgroundColor="white"
          display="block"
          width="65%"
          height="1050px"
          maxWidth="980px"
          margin="50px auto 0"
        >
          <Flex
            color="white"
            templateRows="repeat(2, 1fr)"
            templateColumns="repeat(5, 1fr)"
            gap={4}
          >
            <Box className="write-background" width="100%">
              <Box className="write-text" fontWeight="bold">
                온다파츠 회원가입
                <span
                  style={{
                    fontSize: "15px",
                    display: "block",
                    margin: "15px 0 25px",
                    lineHeight: "1.5",
                    fontWeight: "400",
                  }}
                >
                  더 스마트한 소싱과 판매를 위해 지금 가입하세요.
                  <br />
                  계정이 이미 있으신가요?{" "}
                  <Link
                    href="/auth/login"
                    style={{
                      fontWeight: "bold",
                      margin: "0 4px",
                      textDecoration: "underline",
                      color: "#0066cc", // 파란색 계열의 색상 코드
                    }}
                    isExternal
                  >
                    로그인
                  </Link>
                </span>
              </Box>

              <Box width="100%" mt="50px" className="register_form_bx">
                <Text className="register_tit">
                  이메일<span>*</span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  placeholder="이메일을 입력해 주세요"
                  value={companyMail}
                  onChange={handleCompanyMail}
                />
                <Text className="register_tit">
                  비밀번호<span>*</span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  type="password"
                  placeholder="비밀번호를 입력해 주세요"
                  value={memberPassword}
                  onChange={handleMemberPassword}
                />
                <Text className="register_tit">
                  회사명<span></span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  placeholder="업체명을 입력해 주세요"
                  value={companyName}
                  onChange={handleCompanyName}
                />
                <Text className="register_tit">
                  이름<span>*</span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  placeholder="사용자 이름을 입력해 주세요"
                  value={userName}
                  onChange={handleUserName}
                />
                <Text className="register_tit">
                  관심분야<span>*</span>
                </Text>{" "}
                <div
                  style={{
                    display: "flex",
                    color: "#333",
                    fontSize: "15px",
                    width: "90%",
                    maxWidth: "400px",
                    margin: "0 auto 20px",
                    alignItems: "center", // 중앙 정렬을 위해 추가
                  }}
                  className="register_select_bx"
                >
                  <ReactSelect
                    placeholder="관심 분야를 선택해 주세요"
                    value={interestValue}
                    onChange={handleInterest}
                    options={interestOptions}
                    styles={customStyles}
                  />
                </div>
                <Text className="register_tit">
                  회사위치<span>*</span>
                </Text>{" "}
                <div
                  style={{
                    display: "flex",
                    color: "#333",
                    fontSize: "15px",
                    width: "90%",
                    maxWidth: "400px",
                    margin: "0 auto 20px",
                    alignItems: "center", // 중앙 정렬을 위해 추가
                  }}
                  className="register_select_bx"
                >
                  <ReactSelect
                    options={countryOptions}
                    value={countryValue}
                    onChange={changeCountryHandler}
                    styles={customStyles}
                  />
                </div>
                <div
                  style={{
                    marginTop: "12px",
                    color: "#333",
                    width: "90%",
                    margin: "25px auto",
                    maxWidth: "400px",
                    fontSize: "13px",
                  }}
                >
                  <div>
                    <input
                      type="checkbox"
                      style={{ marginRight: "10px" }}
                      value={isAgree}
                      onChange={handleAgree}
                    />
                    <label style={{ color: "#999", maxWidth: "400px" }}>
                      온다파츠
                      <Link
                        href="/policy/service"
                        style={{
                          fontWeight: "bold",
                          margin: "0 4px",
                          textDecoration: "underline",
                          color: "#0066cc", // 파란색 계열의 색상 코드
                        }}
                        isExternal
                      >
                        서비스 약관
                      </Link>
                      및
                      <Link
                        href="/policy/privacy"
                        style={{
                          fontWeight: "bold",
                          margin: "0 4px",
                          textDecoration: "underline",
                          color: "#0066cc", // 파란색 계열의 색상 코드
                        }}
                        isExternal
                      >
                        개인정보 취급방침
                      </Link>
                      에 동의합니다.
                    </label>
                  </div>
                </div>
              </Box>

              <Button
                className="write-register-btn"
                onClick={() => sendEmail()}
              >
                가입하기
              </Button>
              {/* 🔥 Google 로그인 버튼 추가 */}
              <Box width="90%" maxWidth="400px" margin="3px auto 0">
                {" "}
                {/* ✅ 여백을 줄임 */}
                <GoogleLoginButton
                  onSuccess={handleGoogleLoginSuccess}
                  language="ko"
                />
              </Box>
            </Box>
          </Flex>
        </Box>
        <Box className="bg_register"></Box>
      </Box>
    </BaseLayout>
  );
}
