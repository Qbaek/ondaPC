import { Input, Textarea } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import BaseLayout from "../../components//base_layout";
import { SetToken, GetCookie } from "../../provider/common";
import { authLogin, decodeTokenParameter } from "../../provider/auth";
import Swal from "sweetalert2";
import Link from "next/link";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";
import { useRouter } from "next/router";
import { useDropzone } from "react-dropzone";
import { useNotification } from "../../provider/notificationContext";
import { fetchServerSideSwitchData } from "../../lib/getServerSideSwitchData";

const axios = require("axios").default;
export default function CompanyInformation({ serverSideSwitchData }) {
  //업체명
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  // 비즈니스 타입
  const [businessType, setBusinessType] =
    useState("유통업체/재판매업체/중개업체");
  // Company Description
  const [companyDescription, setCompanyDescription] = useState("");
  // 통화 설정
  const [currencySetting, setCurrencySetting] = useState();
  // 품질 인증
  const [qualityCertification, setQualityCertification] = useState("");
  // 테스팅 능력
  const [testingCapability, setTestingCapability] = useState("");
  // 국가 코드 선택
  const countryOptions = useMemo(() => countryList().getData(), []);
  const [countryValue, setCountryValue] = useState("");

  const router = useRouter();
  const lang = detectLanguage(router);
  const [isuploading, setIsUploading] = useState(false);
  const [uploadingText, setUploadingText] = useState("파일을 업로드 중입니다.");
  const [fileUrl, setFileUrl] = useState("");
  const [switchData, setSwitchData] = useState(serverSideSwitchData);
  const { fetchNotiCount } = useNotification();
  // SNS 회원가입때문에 만든것. 국가,통화설정은 기본 disabled 처리인데 SNS 고객의 경우 enable 한다
  const [isDisabled, setIsDisabled] = useState(false);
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

  const onDrop = useCallback(async (acceptedFiles) => {
    // 파일 업로드를 시작함
    setIsUploading(true);
    setUploadingText("파일을 업로드 중입니다.");

    // axios를 사용한 파일 업로드
    try {
      const url =
        process.env.PANDA_CDN_API_URL + "/v1/api/imageUploadOndapartsTemporary";
      const formData = new FormData();
      const axios = require("axios").default;
      formData.append("file", acceptedFiles[0]);

      const response = await axios.post(url, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      // 업로드 성공 시
      setUploadingText("업로드 완료");

      // CDN URL 설정
      // const cdnUrl =
      //   "https://stage.cdn.pandaparts.co.kr/images/ondaparts/rasberrypie.jpeg";

      const cdnUrl = response.data.data;
      // console.log(response.data.data);

      setFileUrl(cdnUrl);

      // 업로드 상태 업데이트
      setIsUploading(false);

      // 회사 정보 데이터에 파일 URL 추가
      setData((prevData) => ({
        ...prevData,
        business_card_url: cdnUrl,
      }));
    } catch (error) {
      console.error("파일 업로드 중 오류 발생:", error);
      setUploadingText("업로드 오류");
      setIsUploading(false);

      // 에러 메시지 상세 정보 표시
      let errorMessage = "파일 업로드 중 오류가 발생했습니다.";
      if (error.response) {
        // 서버 응답이 있는 경우 - 상태 코드가 2xx 범위가 아님
        errorMessage += ` (Status: ${error.response.status})`;
        console.error("응답 데이터:", error.response.data);
      } else if (error.request) {
        // 요청은 이루어졌으나 응답을 받지 못한 경우
        errorMessage += " (서버로부터 응답이 없습니다)";
      }
      console.error("에러 메시지:", errorMessage);
      // Swal.fire("오류 발생", errorMessage, "error");
    }
  }, []);

  // 파일 타입을 제한하는 부분 수정
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: "image/jpeg, image/png, image/gif, image/webp",
  });

  // 데이터 담기
  const [data, setData] = useState({
    member_id: "",
    buyer_name: "",
    company_name: "",
    email: "",
    phone: "",
    business_type: "유통업체/재판매업체/중개업체",
    quality_certification: "",
    testing_capability: "",
  });

  const handleCompanyName = useCallback((e) => {
    data.company_name = e.target.value;
    setCompanyName(e.target.value);
    setData(data);
  });

  const handleCompanyDescriptionChange = useCallback((e) => {
    const certValue = e.target.value;
    setCompanyDescription(certValue);
    data.company_description = certValue;
    setData(data);
  }, []);

  const handleBusinessTypeChange = useCallback((e) => {
    const selectedType = e.target.value;
    setBusinessType(selectedType);
    data.business_type = selectedType;
    setData(data);
  }, []);

  const handleCurrencyTypeChange = useCallback((e) => {
    const selectedType = e.target.value;
    setCurrencySetting(selectedType);
    data.currency_setting = selectedType;
    setData(data);
  }, []);

  const handleQualityCertificationChange = useCallback((e) => {
    const certValue = e.target.value;
    setQualityCertification(certValue);
    data.quality_certification = certValue;
    setData(data);
  }, []);

  const handleTestingCapabilityChange = useCallback((e) => {
    const testValue = e.target.value;
    setTestingCapability(testValue);
    data.testing_capability = testValue;
    setData(data);
  }, []);

  const changeCountryHandler = (value) => {
    setCountryValue(value);
  };

  // 회원 정보 수정에 필요한 값들 조회
  const getCompanyInfo = async () => {
    const access_token = await GetCookie("ondaPcToken");
    const result = await decodeTokenParameter(access_token);

    const getMemberCompanyUrl =
      process.env.ONDA_API_URL + "/api/partner/submitEmployeeApplication";
    const axios = require("axios").default;
    const res = await axios.get(getMemberCompanyUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    const company = res.data.company;
    const employee = res.data.member;
    setSwitchData(company);

    // 화면에 노출되는 값들 세팅
    // 회사명
    setCompanyName(company.name);
    // 회사명이 없는 경우 false 로 변경
    // setIsDisabled(company.name.length === 0 ? false : true);
    setEmail(employee.email_id);
    // 국가 코드
    setCountryValue(
      countryOptions.find((option) => option.value === company.country_code)
    );
    // 통화설정
    setCurrencySetting(
      company.name.length === 0 ? "KRW" : company.currency_setting
    );
    setCompanyDescription(company.company_description);
    setBusinessType(company.business_type);
    setQualityCertification(company.quality_certification);
    setTestingCapability(company.testing_capability);
    setFileUrl(company.business_card);
    // API POST 로 보낼때 값 세팅
    data.company_id = result.payload.company_id;
    data.company_name = company.name;
    data.email = result.payload.id;
    data.buyer_password = result.payload.password;
    data.buyer_password_confirm = result.payload.password;
    data.buyer_password_origin = result.payload.password;
    data.business_type = company.business_type;
    data.quality_certification = company.quality_certification;
    data.testing_capability = company.testing_capability;
    data.company_description = company.company_description;
    data.currency_setting =
      company.name.length === 0 ? "KRW" : company.currency_setting;
  };

  const sendReadUrl = async () => {
    try {
      let readBody = {
        link_url: router.asPath,
      };

      const readURL = process.env.ONDA_API_URL + "/api/noti/url";
      const readRes = await axios.patch(readURL, readBody, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (readRes.status == 200) {
        fetchNotiCount();
      }
    } catch (e) {
      console.log("err" + e);
    }
  };

  useEffect(() => {
    getCompanyInfo();
    sendReadUrl();
  }, []);

  const saveCompanyInformation = async () => {
    const axios = require("axios").default;
    // SNS 가입했을때 국가 코드 미 입력시 경고창
    if (countryValue === undefined) {
      Swal.fire(getTranslation(lang, "MypageCountryAsk"));
      return;
    }
    // 국가 코드와 국가명 데이터 연동에 추가 (ISO 3166 표준)
    data.country_code = countryValue.value; // 국가 코드값 KR
    data.country_name = countryValue.label; // 국가명 Korea, Republic of
    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/partner/modifyOnlyCompanyApplication`,
        data,
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
        }
      );
      // 정상적으로 수정되면 쿠키값을 업데이트 한다.
      if (res.data.status === 200) {
        Swal.fire(getTranslation(lang, "MypageModify"));
      } else {
        Swal.fire(getTranslation(lang, "MypageModifyRetry"));
      }
    } catch (e) {
      Swal.fire(getTranslation(lang, "MypageModifyFail"));

      console.log(e);
    }
  };

  const sendEmail = async () => {
    const axios = require("axios").default;
    if (
      data.company_name === undefined ||
      data.company_name === "" ||
      data.company_name === null
    ) {
      Swal.fire(getTranslation(lang, "MypageCompanyAsk"));
      return;
    }

    // SNS 가입했을때 국가 코드 미 입력시 경고창
    if (countryValue === undefined) {
      Swal.fire(getTranslation(lang, "MypageCountryAsk"));
      return;
    }

    // 국가 코드와 국가명 데이터 연동에 추가 (ISO 3166 표준)
    data.country_code = countryValue.value; // 국가 코드값 KR
    data.country_name = countryValue.label; // 국가명 Korea, Republic of
    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/partner/modifyCompanyApplication`,
        data,
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
        }
      );
      // 정상적으로 수정되면 쿠키값을 업데이트 한다.
      if (res.data.status === 200) {
        // 수정되면 이미지 파일을 업로드 한다.
        const axios = require("axios").default;
        // 이미지 파일 업로드
        const url =
          process.env.PANDA_CDN_API_URL + "/v1/api/imageUploadOndaparts";
        const body = {
          company_id: data.company_id,
          image_link: fileUrl,
        };
        const response = await axios.post(url, body);
        Swal.fire(getTranslation(lang, "MypageModify"));
      } else {
        Swal.fire(getTranslation(lang, "MypageModifyRetry"));
      }
    } catch (e) {
      Swal.fire(getTranslation(lang, "MypageModifyFail"));

      console.log(e);
    }
  };
  return (
    <BaseLayout>
      <div className="modify_wrap mypage_container">
        <div className="mypage_reponse">
          <div>
            <div>
              <div className="modify_switch">
                <div>
                  <div className="modify_switch_lft">
                    <div>
                      <i className="xi-user-o"></i>
                    </div>
                    <p>
                      <strong>{switchData.name}</strong>
                      <span>
                        <i className="xi-maker"></i>
                        {switchData.country_name}
                      </span>
                    </p>
                  </div>
                  <div className="modify_switch_rt">
                    {switchData.role === "seller" ? (
                      <p className="modify_switch_seller_kr">
                        <strong>판매자</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : switchData.role === "buyer" ? (
                      <p className="modify_switch_buyer">
                        <strong>구매자</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                <div>
                  <p>회사 인증 상태 :</p>
                  {switchData.role === "seller" ? (
                    <span>인증</span>
                  ) : switchData.role === "buyer" ? (
                    <span>미인증</span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="mypage_title">
                <ul>
                  <li>
                    <Link href="/mypage/modify">
                      {getTranslation(lang, "MypageInformation")}
                    </Link>
                  </li>
                  <li className="on">
                    <div>
                      {getTranslation(lang, "MypageCompanyInformation")}
                    </div>
                  </li>
                  <li>
                    <Link href="/mypage/address">
                      {getTranslation(lang, "addressBook")}
                    </Link>{" "}
                  </li>
                  <li>
                    <Link href="/mypage/message">
                      {getTranslation(lang, "Notifications")}
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="modify_table">
                <h3>회사 정보</h3>
                <table>
                  <tr>
                    <th>이메일</th>
                    <td>
                      <Input
                        placeholder={getTranslation(lang, "MypageEmailAsk")}
                        value={email}
                        onChange={handleCompanyName}
                        isDisabled
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>{getTranslation(lang, "MypageCompany")}</th>
                    <td>
                      <Input
                        placeholder={getTranslation(lang, "MypageCompanyAsk")}
                        value={companyName}
                        onChange={handleCompanyName}
                      />
                    </td>
                  </tr>
                  <tr>
                    <th>업종</th>
                    <td>
                      <select
                        value={businessType}
                        onChange={handleBusinessTypeChange}
                      >
                        <option value="유통업체/재판매업체/중개업체">
                          유통업체/재판매업체/중개업체
                        </option>
                        <option value="제조">제조</option>
                        <option value="설계/연구/개발">설계/연구/개발</option>
                      </select>
                    </td>
                  </tr>
                  <tr>
                    <th>{getTranslation(lang, "MypageCompanyCountry")}</th>
                    <td>
                      <div>
                        <ReactSelect
                          className="modify_country"
                          options={countryOptions}
                          value={countryValue}
                          onChange={changeCountryHandler}
                          styles={customStyles}
                          isDisabled={isDisabled}
                        />
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <th>{getTranslation(lang, "currencySetting")}</th>
                    <td>
                      <select
                        value={currencySetting}
                        onChange={handleCurrencyTypeChange}
                        style={
                          isDisabled === true
                            ? {
                                backgroundColor: "#f5f5f5",
                                color: "#888",
                                cursor: "not-allowed",
                                border: "1px solid #ccc",
                              }
                            : {} // 활성화 상태일 경우 기본 스타일로
                        }
                        disabled={isDisabled}
                      >
                        <option value="KRW">KRW</option>
                        <option value="USD">USD</option>
                      </select>
                    </td>
                  </tr>
                </table>
              </div>
              <div className="modify_btns">
                <button
                  className="modify_button"
                  onClick={() => saveCompanyInformation()}
                >
                  {getTranslation(lang, "inventoryModify")}
                </button>
              </div>
              <div className="modify_card">
                <h3>회사소개</h3>
                <Textarea
                  value={companyDescription}
                  onChange={handleCompanyDescriptionChange}
                  placeholder="회사 소개를 압력해 주세요"
                  rows={4} // 원하는 줄 수로 조절 가능
                  style={{ width: "100%", resize: "vertical" }}
                />
              </div>
              <div className="modify_card">
                <h3>명함 등록</h3>

                {/* 드롭존은 항상 표시 (업로드 중에도 사라지지 않음) */}
                <div
                  {...getRootProps()}
                  className="dropzone modify_card_drop"
                  style={{ textAlign: "center" }}
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p>
                      파일 첨부하기 <br></br>업로드할 파일을 클릭 또는 끌어다
                      첨부하기
                    </p>
                  ) : (
                    <p>
                      파일 첨부하기 <br></br>업로드할 파일을 클릭 또는 끌어다
                      첨부하기
                    </p>
                  )}
                </div>

                {/* 업로드 중일 때 로딩 표시 - 드롭존 아래에 표시 */}
                {isuploading && (
                  <div
                    className="upload-loading"
                    style={{ marginTop: "15px", textAlign: "center" }}
                  >
                    <p>{uploadingText}</p>
                    <div
                      className="loading-spinner"
                      style={{
                        width: "30px",
                        height: "30px",
                        border: "3px solid #f3f3f3",
                        borderTop: "3px solid #3182ce",
                        borderRadius: "50%",
                        margin: "10px auto",
                        animation: "spin 1s linear infinite",
                      }}
                    ></div>
                    <style jsx>{`
                      @keyframes spin {
                        0% {
                          transform: rotate(0deg);
                        }
                        100% {
                          transform: rotate(360deg);
                        }
                      }
                    `}</style>
                  </div>
                )}

                {/* 기존 명함 이미지가 있으면 드롭존 아래에 표시 */}
                {fileUrl && (
                  <div className="file-preview" style={{ marginTop: "20px" }}>
                    <div className="file-info">
                      <div
                        className="preview-image"
                        style={{
                          position: "relative",
                          display: "inline-block",
                          maxWidth: "100%",
                        }}
                      >
                        {/* 삭제 버튼 - 이미지의 오른쪽 상단에 위치하도록 조정 */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // 사용자에게 삭제 확인
                            if (confirm("이 명함 이미지를 삭제하시겠습니까?")) {
                              // 파일 URL 및 관련 정보 초기화
                              setFileUrl("");

                              // 회사 정보 데이터에서 파일 URL 제거
                              setData((prevData) => ({
                                ...prevData,
                                business_card_url: "",
                              }));
                            }
                          }}
                          style={{
                            position: "absolute",
                            top: "10px",
                            right: "10px",
                            background: "rgba(255, 0, 0, 0.7)",
                            color: "white",
                            border: "none",
                            borderRadius: "50%",
                            width: "24px",
                            height: "24px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            zIndex: "10",
                            padding: "0",
                            lineHeight: "1",
                            fontSize: "16px",
                          }}
                          title="이미지 삭제"
                        >
                          ×
                        </button>
                        <img
                          src={fileUrl}
                          alt="명함 이미지"
                          style={{
                            maxWidth: "100%",
                            maxHeight: "200px",
                            marginTop: "10px",
                            border: "1px solid #eee",
                          }}
                        />
                        <p>
                          <a
                            href={fileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              color: "#3182ce",
                              textDecoration: "none",
                              marginTop: "5px",
                              display: "inline-block",
                            }}
                          >
                            이미지 보기
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="modify_card">
                <h3>품질 인증</h3>
                <p>
                  예: 공급업체를 위한 ISO 9001, AS9120, AS6081과 같은 제3자
                  인증.
                </p>
                <input
                  value={qualityCertification}
                  onChange={handleQualityCertificationChange}
                  placeholder="품질 인증 정보를 입력하세요"
                />
              </div>
              <div className="modify_card">
                <h3>테스트 역량</h3>
                <p>
                  예: 자체 검사 능력을 갖춘 유통사는 내부 품질 관리에 대한
                  의지를 보여줍니다. 신뢰할 수 있는 공급자는 신뢰 구축을 위해
                  샘플 검사 보고서나 장비 목록을 제공합니다.
                </p>
                <input
                  value={testingCapability}
                  onChange={handleTestingCapabilityChange}
                  placeholder="검증 능력에 대해 설명해주세요"
                />
              </div>
              <div className="modify_btns">
                <button className="modify_button" onClick={() => sendEmail()}>
                  {switchData.register_status === "REGISTERED"
                    ? getTranslation(lang, "inventoryApprove")
                    : getTranslation(lang, "inventoryModify")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const serverSideSwitchData = await fetchServerSideSwitchData(token);
  return {
    props: {
      serverSideSwitchData,
    },
  };
}
