import {
  Box,
  Input,
  Flex,
  Button,
  InputGroup,
  InputRightElement,
  IconButton,
  FormControl,
  FormErrorMessage,
} from "@chakra-ui/react";
import React, {
  useState,
  useEffect,
  useCallback,
  useRef,
  useMemo,
} from "react";
import BaseLayout from "../../components//base_layout";
import { SetToken, GetCookie } from "../../provider/common";
import { authLogin, decodeTokenParameter } from "../../provider/auth";
import Swal from "sweetalert2";
import Link from "next/link";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {
  detectLanguage,
  getTranslation,
} from "../../components/common/translations";
import { useRouter } from "next/router";
import { fetchServerSideSwitchData } from "../../lib/getServerSideSwitchData";

const axios = require("axios").default;

export default function Home({ serverSideSwitchData }) {
  //회원명
  const [buyerName, setBuyerName] = useState("");
  // 연락처
  const [companyNumber, setCompanyNumber] = useState("");
  // 이메일
  const [companyMail, setCompanyMail] = useState("");
  // 비밀번호
  const [buyerPassword, setBuyerPassword] = useState("");
  // 비밀번호
  const [buyerPasswodConfirm, setBuyerPasswordConfirm] = useState("");
  // 비밀번호 표시/숨김
  const [showPassword, setShowPassword] = useState(false);
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false);

  const [mode, setMode] = useState("modify_member");
  const [switchData, setSwitchData] = useState(serverSideSwitchData);

  const resetPasswordRef = useRef(null);
  const updateProfileRef = useRef(null);

  // Billing Address
  const [hostID, setHostID] = useState("");
  const [errors, setErrors] = useState({});

  const countryOptions = useMemo(() => countryList().getData(), []);

  const router = useRouter();
  const lang = detectLanguage(router);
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
    member_id: "",
    buyer_name: "",
    company_name: "",
    email: "",
    phone: "",
    buyer_password_origin: "",
    buyer_password: "",
    buyer_password_confirm: "",
    isHashed: true,
    billingAddress: {
      id: hostID || null,
      address_line: "",
      postal_code: "",
      country_code: null,
      country_name: null,
      set_default: "1",
    },
  });

  const billingAddressData = async () => {
    try {
      const url = `${process.env.ONDA_API_URL}/api/checkout/billing-address`;
      const response = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      setHostID(response.data.billingAddressKey);

      setData((prev) => ({
        ...prev,
        billingAddress: {
          ...prev.billingAddress,
          ...response.data.billingAdressLists[0],
        },
      }));
    } catch (error) {
      console.error("Failed to fetch billing summary:", error);
    }
  };

  // Billing Address Input Value
  const handleBillingChange = (field, value) => {
    setData((prev) => ({
      ...prev,
      billingAddress: {
        ...prev.billingAddress,
        [field]: value,
      },
    }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  // Billing Address Error Check
  const validate = () => {
    const billing = data.billingAddress;
    const newErrors = {};
    if (!billing.address_line || billing.address_line.trim() === "")
      newErrors.address_line = getTranslation("en", "enterAddress");
    if (!billing.postal_code)
      newErrors.postal_code = getTranslation("en", "enterZip");
    if (!billing.country_code)
      newErrors.country_code = getTranslation("en", "enterCountry");

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  //업체명
  const handleBuyerName = useCallback((e) => {
    data.buyer_name = e.target.value;
    setBuyerName(e.target.value);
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

  // 비밀번호
  const hanldeBuyerPassword = useCallback((e) => {
    data.buyer_password = e.target.value;
    setBuyerPassword(e.target.value);
    setData(data);
    data.isHashed = false;
  });
  // 비밀번호 확인
  const hanldeBuyerPasswordConfirm = useCallback((e) => {
    data.buyer_password_confirm = e.target.value;
    setBuyerPasswordConfirm(e.target.value);
    setData(data);
    data.isHashed = false;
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

  // 회원 정보 수정에 필요한 값들 조회
  const getBuyerInfo = async () => {
    const access_token = await GetCookie("ondaPcToken");
    const result = await decodeTokenParameter(access_token);
    // 화면에 노출되는 값들 세팅
    // 이메일
    setCompanyMail(result.payload.email);
    // 회원명
    setBuyerName(result.payload.name);
    // 연락처
    setCompanyNumber(result.payload.tel);
    // 비밀번호
    setBuyerPassword(result.payload.password);
    // 비밀번호 확인
    setBuyerPasswordConfirm(result.payload.password);
    // API POST 로 보낼때 값 세팅
    data.member_id = result.payload.member_id;
    data.buyer_name = result.payload.name;
    data.company_name = result.payload.company_name;
    data.phone = result.payload.tel;
    data.email = result.payload.email;
    data.buyer_password = result.payload.password;
    data.buyer_password_confirm = result.payload.password;
    data.buyer_password_origin = result.payload.password;
  };

  useEffect(() => {
    billingAddressData();

    getBuyerInfo();
  }, []);

  const sendEmail = async () => {
    if (!validate()) return;

    const axios = require("axios").default;

    if (
      data.buyer_name === undefined ||
      data.buyer_name === "" ||
      data.buyer_name === null
    ) {
      Swal.fire(getTranslation(lang, "MypageIdAsk"));
      return;
    }

    if (data.email === undefined || data.email === "" || data.email === null) {
      Swal.fire(getTranslation(lang, "MypageEmailAsk"));
      return;
    }

    if (
      data.buyer_password === undefined ||
      data.buyer_password === "" ||
      data.buyer_password === null
    ) {
      Swal.fire(getTranslation(lang, "MypagePasswordAsk"));
      return;
    }

    if (
      data.buyer_password_confirm === undefined ||
      data.buyer_password_confirm === "" ||
      data.buyer_password_confirm === null
    ) {
      Swal.fire(getTranslation(lang, "MypagePasswordAskConfirm"));
      return;
    }

    if (data.buyer_password !== data.buyer_password_confirm) {
      Swal.fire(getTranslation(lang, "MypagePasswordNotSame"));
      return;
    }

    data.isHashed =
      data.buyer_password_origin === data.buyer_password ? true : false;
    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/partner/modifySellerApplication`,
        data,
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
        }
      );
      // 정상적으로 수정되면 쿠키값을 업데이트 한다.
      if (res.data.status === 200) {
        // 비밀번호가 변경되면 3번째 파라미터가 암호화가 되었느냐를 따지는 것인데
        // 암호화가 되었다면 true 안되면 false 인데 (기본값은 false)
        // data.buyer_password_origin 과 data.buyer_password가 다르면 false 같으면 true
        const auth = await authLogin(
          data.email.trim(),
          data.buyer_password.trim(),
          data.buyer_password_origin === data.buyer_password ? true : false
        );
        SetToken(auth.access_token);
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
                  <li className="on">
                    <div>{getTranslation(lang, "MypageInformation")}</div>
                  </li>
                  <li>
                    <Link href="/mypage/company">
                      {getTranslation(lang, "MypageCompanyInformation")}
                    </Link>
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

              <div className="modify_table" id="personal_modify_section">
                <div className="modify_table_area">
                  <h3 ref={updateProfileRef}>계정정보</h3>
                  <table>
                    <tr>
                      <th>{getTranslation(lang, "MypageId")}</th>
                      <td>
                        <Input
                          placeholder={getTranslation(lang, "MypageEmailAsk")}
                          value={companyMail}
                          onChange={handleCompanyMail}
                          autoComplete="off" // 자동 완성 비활성화
                          isDisabled
                        />
                      </td>
                    </tr>
                    <tr>
                      <th>{getTranslation(lang, "MypageName")}</th>
                      <td>
                        <Input
                          placeholder={getTranslation(lang, "MypageIdAsk")}
                          value={buyerName}
                          onChange={handleBuyerName}
                        />
                      </td>
                    </tr>
                    <tr>
                      <th>{getTranslation(lang, "MypagePhone")}</th>
                      <td>
                        <Input
                          placeholder={getTranslation(lang, "MypagePhoneAsk")}
                          onKeyUp={handleNumberCheck}
                          value={companyNumber}
                          onChange={handleCompanyNumber}
                        />
                      </td>
                    </tr>
                  </table>
                  <h3
                    style={{
                      marginTop: "40px",
                      float: "left",
                    }}
                  >
                    {getTranslation(lang, "BillingAddress")}
                  </h3>

                  <table>
                    <tr>
                      <th> {getTranslation(lang, "AddressLine")}</th>
                      <td>
                        <FormControl isInvalid={errors.address_line} mb={4}>
                          <Input
                            value={data.billingAddress.address_line}
                            onChange={(e) =>
                              handleBillingChange(
                                "address_line",
                                e.target.value
                              )
                            }
                          />
                          <FormErrorMessage>
                            {errors.address_line}
                          </FormErrorMessage>
                        </FormControl>
                      </td>
                    </tr>
                    <tr>
                      <th> {getTranslation(lang, "country")}</th>
                      <td>
                        <FormControl isInvalid={errors.country_code} mb={4}>
                          <ReactSelect
                            options={countryOptions}
                            value={
                              countryOptions.find(
                                (opt) =>
                                  opt.value === data.billingAddress.country_code
                              ) || null
                            }
                            onChange={(val) => {
                              handleBillingChange("country_code", val.value);
                              handleBillingChange("country_name", val.label);
                            }}
                          />
                          {errors.country_code && (
                            <Box color="red.500" fontSize="sm" mt={1}>
                              {errors.country_code}
                            </Box>
                          )}
                        </FormControl>
                      </td>
                    </tr>
                    <tr>
                      <th> {getTranslation(lang, "postalCode")}</th>
                      <td>
                        <FormControl isInvalid={errors.postal_code} mb={4}>
                          <Input
                            value={data.billingAddress.postal_code}
                            onChange={(e) =>
                              handleBillingChange("postal_code", e.target.value)
                            }
                          />
                          <FormErrorMessage>
                            {errors.postal_code}
                          </FormErrorMessage>
                        </FormControl>
                      </td>
                    </tr>
                  </table>

                  <h3
                    ref={resetPasswordRef}
                    style={{
                      marginTop: "40px",
                    }}
                  >
                    비밀번호 변경
                  </h3>
                  <table>
                    <tr>
                      <th>{getTranslation(lang, "MypagePassword")}</th>
                      <td>
                        <InputGroup>
                          <Input
                            type={showPassword ? "text" : "password"}
                            placeholder={getTranslation(
                              lang,
                              "MypagePasswordAsk"
                            )}
                            onChange={hanldeBuyerPassword}
                            autoComplete="new-password" // 비밀번호 자동 완성 비활성화
                          />
                          <InputRightElement>
                            <IconButton
                              h="1.75rem"
                              size="sm"
                              variant="ghost"
                              onClick={() => setShowPassword(!showPassword)}
                              icon={showPassword ? <FaEye /> : <FaEyeSlash />}
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                            />
                          </InputRightElement>
                        </InputGroup>
                      </td>
                    </tr>
                    <tr>
                      <th>{getTranslation(lang, "MypagePasswordConfirm")}</th>
                      <td>
                        <InputGroup>
                          <Input
                            type={showPasswordConfirm ? "text" : "password"}
                            placeholder={getTranslation(
                              lang,
                              "MypagePasswordAskConfirm"
                            )}
                            onChange={hanldeBuyerPasswordConfirm}
                          />
                          <InputRightElement>
                            <IconButton
                              h="1.75rem"
                              size="sm"
                              variant="ghost"
                              onClick={() =>
                                setShowPasswordConfirm(!showPasswordConfirm)
                              }
                              icon={
                                showPasswordConfirm ? <FaEye /> : <FaEyeSlash />
                              }
                              aria-label={
                                showPasswordConfirm
                                  ? "Hide password"
                                  : "Show password"
                              }
                            />
                          </InputRightElement>
                        </InputGroup>
                      </td>
                    </tr>
                  </table>
                </div>
              </div>

              <div className="modify_btns">
                <button className="modify_button" onClick={() => sendEmail()}>
                  {getTranslation(lang, "inventoryModify")}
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
