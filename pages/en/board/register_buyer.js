import { Box, Input, Link, Flex, Button } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import BaseLayout from "../../../components/base_layout_global";
import { GetCookie } from "../../../provider/common";
import $ from "jquery";
import Swal from "sweetalert2";
export default function Home() {
  //회원명
  const [buyerName, setBuyerName] = useState("");
  //업체명
  const [companyName, setCompanyName] = useState("");
  // 연락처
  const [companyNumber, setCompanyNumber] = useState("");
  // 이메일
  const [companyMail, setCompanyMail] = useState("");
  // 비밀번호
  const [buyerPassword, setBuyerPassword] = useState("");
  // 비밀번호
  const [buyerPasswodConfirm, setBuyerPasswordConfirm] = useState("");
  // 개인정보수집/동의 체크
  const [isAgree, setIsAgree] = useState("");
  // 국가 코드 선택
  const countryOptions = useMemo(() => countryList().getData(), []);
  // "United States"을 기본값으로 설정
  const [countryValue, setCountryValue] = useState(
    countryOptions.find((option) => option.label === "United States")
  );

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
    company_name: "",
    email: "",
    phone: "",
    buyer_password: "",
    private: "Y",
    buyer_password_confirm: "",
  });

  //업체명
  const handleBuyerName = useCallback((e) => {
    data.buyer_name = e.target.value;
    setBuyerName(e.target.value);
    setData(data);
  });

  const handleCompanyName = useCallback((e) => {
    data.company_name = e.target.value;
    setCompanyName(e.target.value);
    setData(data);
  });

  //연락처
  const handleCompanyNumber = useCallback((e) => {
    data.phone = e.target.value;
    setCompanyNumber(e.target.value);
    setData(data);
  });

  //이메일
  const handleCompanyMail = useCallback((e) => {
    data.email = e.target.value;
    setCompanyMail(e.target.value);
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
  // 비밀번호
  const hanldeBuyerPassword = useCallback((e) => {
    data.buyer_password = e.target.value;
    setBuyerPassword(e.target.value);
    setData(data);
  });
  // 비밀번호 확인
  const hanldeBuyerPasswordConfirm = useCallback((e) => {
    data.buyer_password_confirm = e.target.value;
    setBuyerPasswordConfirm(e.target.value);
    setData(data);
  });

  // 연락처 문자 체크
  const handleNumberCheck = useCallback((e) => {
    const special = /[\s\{\}\[\]\/?.,;:|\)*~`!^\_+<>@\#$%&\\\=\(\'\"]/g;
    const character = /[a-z|ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g;
    const ele = e.target;

    if (special.test(ele.value)) {
      ele.value = ele.value.replace(special, "");
      Swal.fire("Special characters are not allowed.");
    } else if (character.test(ele.value)) {
      ele.value = ele.value.replace(character, "");
      Swal.fire("Characters are not allowed. Only numbers are allowed.");
    }
  });

  const changeCountryHandler = (value) => {
    // console.log('changeCountryhandle is '+JSON.stringify(value));
    setCountryValue(value);
  };

  useEffect(() => {}, []);

  const sendEmail = async () => {
    const axios = require("axios").default;

    if (
      data.buyer_name === undefined ||
      data.buyer_name === "" ||
      data.buyer_name === null
    ) {
      Swal.fire("Please enter your name.");
      return;
    }

    if (
      data.company_name === undefined ||
      data.company_name === "" ||
      data.company_name === null
    ) {
      Swal.fire("Please enter your company name.");
      return;
    }
    if (data.phone === undefined || data.phone === "" || data.phone === null) {
      Swal.fire("Please enter your contact information.");
      return;
    }
    if (data.email === undefined || data.email === "" || data.email === null) {
      Swal.fire("Please enter your email address.");
      return;
    }

    if (
      data.buyer_password === undefined ||
      data.buyer_password === "" ||
      data.buyer_password === null
    ) {
      Swal.fire("Please enter your password.");
      return;
    }

    if (
      data.buyer_password_confirm === undefined ||
      data.buyer_password_confirm === "" ||
      data.buyer_password_confirm === null
    ) {
      Swal.fire("Please check your password.");
      return;
    }

    if (data.buyer_password !== data.buyer_password_confirm) {
      Swal.fire("Passwords do not match.");
      return;
    }

    if (isAgree == 0) {
      Swal.fire("Please agree to the privacy policy.");
      return;
    }

    // 국가 코드와 국가명 데이터 연동에 추가 (ISO 3166 표준)
    data.country_code = countryValue.value; // 국가 코드값 EN
    data.country_name = countryValue.label; // 국가명 United States

    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/partner/submitBuyerApplication`,
        data,
        {
          headers: { Authorization: "Bearer " + (await GetCookie("token")) },
        }
      );

      if (res.data.status === 200) {
        Swal.fire(
          "Thank you for signing up.\nPlease request a quotation."
        ).then((result) => {
          if (result.isConfirmed) {
            window.location.replace("/customer");
          }
        });
      } else if (res.data.status === 409) {
        Swal.fire(
          "You have already signed up with this email.\nPlease log in."
        );
      } else {
        Swal.fire("The registration has failed.");
      }
    } catch (e) {
      Swal.fire("The registration has failed.");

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
                Get Started Buyer{" "}
                <span
                  style={{
                    fontSize: "15px",
                    display: "block",
                    margin: "15px 0 25px",
                    lineHeight: "1.5",
                    fontWeight: "400",
                  }}
                >
                  When you sign up as a buyer, you can request quotations
                  immediately.
                  <br />
                  To become a seller, please apply for seller registration after
                  signing up.
                </span>
              </Box>
              <Box width="100%" mt="50px" className="register_form_bx">
                <Input
                  className="write-subject"
                  placeholder="input your name"
                  value={buyerName}
                  onChange={handleBuyerName}
                />
                <Input
                  className="write-subject"
                  placeholder="input your company name"
                  value={companyName}
                  onChange={handleCompanyName}
                />
                <Input
                  className="write-subject"
                  placeholder="input your phone number"
                  onKeyUp={handleNumberCheck}
                  value={companyNumber}
                  onChange={handleCompanyNumber}
                />
                <Input
                  className="write-subject"
                  placeholder="input your email"
                  value={companyMail}
                  onChange={handleCompanyMail}
                  autoComplete="off" // 자동 완성 비활성화
                />
                <Input
                  type="password"
                  className="write-subject"
                  placeholder="input your password"
                  value={buyerPassword}
                  onChange={hanldeBuyerPassword}
                  autoComplete="new-password" // 비밀번호 자동 완성 비활성화
                />
                <Input
                  type="password"
                  className="write-subject"
                  placeholder="confirm your password"
                  value={buyerPasswodConfirm}
                  onChange={hanldeBuyerPasswordConfirm}
                />
                <div
                  style={{
                    display: "flex",
                    color: "#333",
                    fontSize: "15px",
                    width: "90%",
                    maxWidth: "400px",
                    margin: "0 auto",
                    alignItems: "center", // 중앙 정렬을 위해 추가
                  }}
                >
                  <h3
                    style={{
                      fontSize: "15px;",
                      display: "block",
                      margin: "12px 62px 12px 0", // 오른쪽에 16px 마진 추가
                    }}
                  >
                    Country
                  </h3>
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
                      {/* 서비스의
                      <Link
                        href="/policy/service"
                        style={{ fontWeight: "bold", margin: "0 4px" }}
                        isExternal
                      >
                        이용약관
                      </Link>
                      및
                      <Link
                        href="/policy/privacy"
                        style={{ fontWeight: "bold", margin: "0 4px" }}
                        isExternal
                      >
                        개인정보
                      </Link>
                      취급방침에 동의합니다. */}
                      By creating an account, you agree to our Terms &
                      Conditions and Privacy Policy.
                    </label>
                  </div>
                </div>
              </Box>

              <Button
                display="block"
                backgroundColor="#2D2E49  !important"
                fontSize="20px"
                maxWidth="400px"
                height="50px"
                className="write-register-btn"
                onClick={() => sendEmail()}
              >
                Submit
              </Button>
            </Box>
          </Flex>
        </Box>
        <Box className="bg_register"></Box>
      </Box>
    </BaseLayout>
  );
}
