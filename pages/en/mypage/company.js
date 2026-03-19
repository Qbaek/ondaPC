import { Box, Input, Textarea } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import BaseLayout from "../../../components//base_layout_global";
import { SetToken, GetCookie } from "../../../provider/common";
import { authLogin, decodeTokenParameter } from "../../../provider/auth";
import Swal from "sweetalert2";
import Link from "next/link";
import { useDropzone } from "react-dropzone";

const axios = require("axios").default;
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";
import { useRouter } from "next/router";
import { Select } from "antd";
import RenderResult from "next/dist/server/render-result";
import { useNotification } from "../../../provider/notificationContext";
import { fetchServerSideSwitchData } from "../../../lib/getServerSideSwitchData";

export default function CompanyInformationEn({ serverSideSwitchData }) {
  //업체명
  const [companyName, setCompanyName] = useState("");
  const [email, setEmail] = useState("");
  // 비즈니스 타입
  const [businessType, setBusinessType] = useState(
    "Distributer/Reseller/Broker"
  );
  // 통화 설정
  const [currencySetting, setCurrencySetting] = useState();
  // Company Description
  const [companyDescription, setCompanyDescription] = useState("");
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
  const [rFileName, setRFileName] = useState("");
  const [fileName, setFileName] = useState("");
  const [uploadingText, setUploadingText] = useState("uploading...");
  const [fileUrl, setFileUrl] = useState("");

  const [switchData, setSwitchData] = useState(serverSideSwitchData);

  const [fileSize, setFileSize] = useState(0);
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
    setUploadingText("Uploading...");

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
      setUploadingText("Upload complete");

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
      setUploadingText("Upload Error");
      setIsUploading(false);

      // 에러 메시지 상세 정보 표시
      let errorMessage = "Upload Fail.";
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
    business_type: "Distributer/Reseller/Broker",
    quality_certification: "",
    testing_capability: "",
  });

  const handleCompanyName = useCallback((e) => {
    data.company_name = e.target.value;
    setCompanyName(e.target.value);
    setData(data);
  });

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

  const handleCompanyDescriptionChange = useCallback((e) => {
    const certValue = e.target.value;
    setCompanyDescription(certValue);
    data.company_description = certValue;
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
      company.name.length === 0 ? "USD" : company.currency_setting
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
    data.currency_setting =
      company.name.length === 0 ? "USD" : company.currency_setting;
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
        // 비밀번호가 변경되면 3번째 파라미터가 암호화가 되었느냐를 따지는 것인데
        // 암호화가 되었다면 true 안되면 false 인데 (기본값은 false)
        // data.buyer_password_origin 과 data.buyer_password가 다르면 false 같으면 true
        // const auth = await authLogin(
        //   data.email.trim(),
        //   data.buyer_password.trim(),
        //   data.buyer_password_origin === data.buyer_password ? true : false
        // );
        // SetToken(auth.access_token);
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
                      <p>
                        <strong>Supplier</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : switchData.role === "buyer" ? (
                      <p className="modify_switch_buyer">
                        <strong>Buyer</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <p>Company Verification Status :</p>
                  {switchData.role === "seller" ? (
                    <span>Verified</span>
                  ) : switchData.role === "buyer" ? (
                    <span>Unverified</span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="mypage_title">
                <ul>
                  <li>
                    <Link href="/en/mypage/modify">
                      {getTranslation(lang, "MypageInformation")}
                    </Link>
                  </li>
                  <li className="on">
                    <div>
                      {getTranslation(lang, "MypageCompanyInformation")}
                    </div>
                  </li>
                  <li>
                    <Link href="/en/mypage/address">
                      {getTranslation(lang, "addressBook")}
                    </Link>{" "}
                  </li>
                  <li>
                    <Link href="/en/mypage/message">
                      {getTranslation(lang, "Notifications")}
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="modify_table">
                <h3>Company Information</h3>
                <table>
                  <tr>
                    <th>Email</th>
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
                    <th>Business Type</th>
                    <td>
                      <select
                        value={businessType}
                        onChange={handleBusinessTypeChange}
                      >
                        <option value="Distributer/Reseller/Broker">
                          Distributer/Reseller/Broker
                        </option>
                        <option value="Manufacturer">Manufacturer</option>
                        <option value="Design/Research/Development">
                          Design/Research/Development
                        </option>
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
                <h3>Company Description</h3>
                <Textarea
                  value={companyDescription}
                  onChange={handleCompanyDescriptionChange}
                  placeholder="Briefly describe your company"
                  rows={4} // 원하는 줄 수로 조절 가능
                  style={{ width: "100%", resize: "vertical" }}
                />
              </div>
              <div className="modify_card">
                <h3>Business Card</h3>

                {/* Drop zone is always displayed (even during upload) */}
                <div
                  {...getRootProps()}
                  className="dropzone modify_card_drop"
                  style={{ textAlign: "center" }}
                >
                  <input {...getInputProps()} />
                  {isDragActive ? (
                    <p>
                      Add files
                      <br></br>Click or Drop your files here to upload
                    </p>
                  ) : (
                    <p>
                      Add files
                      <br></br>Click or Drop your files here to upload
                    </p>
                  )}
                </div>

                {/* Loading indicator displayed below the drop zone during upload */}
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

                {/* Display the uploaded business card image below the drop zone */}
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
                        {/* Delete button - positioned at the top right of the image */}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // Confirm deletion with user
                            if (
                              confirm(
                                "Are you sure you want to delete this business card image?"
                              )
                            ) {
                              // Reset file URL and related information
                              setFileUrl("");
                              setFileName("");
                              setRFileName("");
                              setFileSize(0);

                              // Remove file URL from company data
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
                          title="Delete image"
                        >
                          ×
                        </button>
                        <img
                          src={fileUrl}
                          alt="Business card image"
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
                            View image
                          </a>
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="modify_card">
                <h3>Quality Certification</h3>
                <p>
                  e.g., Third-party certifications such as ISO 9001, AS9120, and
                  AS6081 for suppliers.
                </p>
                <input
                  value={qualityCertification}
                  onChange={handleQualityCertificationChange}
                  placeholder="Enter your quality certifications"
                />
              </div>
              <div className="modify_card">
                <h3>Testing Capability</h3>
                <p>
                  e.g., Distributors with in-house testing capabilities, as this
                  indicates a commitment to internal quality. Reputable
                  suppliers provide sample test reports or equipment lists to
                  establish trust.
                </p>
                <input
                  value={testingCapability}
                  onChange={handleTestingCapabilityChange}
                  placeholder="Describe your testing capabilities"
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
