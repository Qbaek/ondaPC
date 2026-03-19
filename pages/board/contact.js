import { Box, Input, Textarea, Flex, Button, Text } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import BaseLayout from "../../components/base_layout";
import Swal from "sweetalert2";
import { authLogin } from "../../provider/auth";
import { SetToken, SetCookie } from "../../provider/common";

export default function ContactUs() {
  //업체명
  const [companyName, setCompanyName] = useState("");
  //사용자명
  const [userName, setUserName] = useState("");
  // 연락처
  const [companyNumber, setCompanyNumber] = useState("");
  // 이메일
  const [companyMail, setCompanyMail] = useState("");
  // 국가 코드
  const [countryCode, setCountryCode] = useState("KR");
  // 전화번호 국가 코드
  const [phoneCode, setPhoneCode] = useState("+82");
  // 체크박스 상태 관리
  const [checkboxes, setCheckboxes] = useState({
    sourcing: false,
    sales: false,
    "inventory data": false,
    others: false,
  });
  // 문의 내용
  const [inquiryMessage, setInquiryMessage] = useState("");

  // 데이터 담기
  const [data, setData] = useState({
    buyer_name: "",
    email: "",
    phone: "",
    company_name: "",
    category: "유통사",
    private: "Y",
    country_code: "KR",
    phone_code: "+82",
    inquiry_types: [],
    message: "",
  });

  //업체명
  const handleCompanyName = useCallback(
    (e) => {
      data.company_name = e.target.value;
      setCompanyName(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  const handleUserName = useCallback(
    (e) => {
      data.buyer_name = e.target.value;
      setUserName(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  //연락처
  const handleCompanyNumber = useCallback(
    (e) => {
      data.phone = e.target.value;
      setCompanyNumber(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  //이메일
  const handleCompanyMail = useCallback(
    (e) => {
      data.email = e.target.value;
      setCompanyMail(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  // 체크박스 핸들러 추가
  const handleCheckboxChange = useCallback(
    (e) => {
      const { value, checked } = e.target;

      // 체크박스 상태 업데이트
      setCheckboxes((prev) => ({
        ...prev,
        [value]: checked,
      }));

      // 데이터 객체 업데이트
      let updatedInquiryTypes = [...data.inquiry_types];

      if (checked) {
        // 체크된 경우 배열에 추가
        if (!updatedInquiryTypes.includes(value)) {
          updatedInquiryTypes.push(value);
        }
      } else {
        // 체크 해제된 경우 배열에서 제거
        updatedInquiryTypes = updatedInquiryTypes.filter(
          (type) => type !== value
        );
      }

      setData({
        ...data,
        inquiry_types: updatedInquiryTypes,
      });
    },
    [data]
  );

  // 문의 내용 핸들러 추가
  const handleInquiryMessage = useCallback(
    (e) => {
      const message = e.target.value;
      setInquiryMessage(message);
      setData({
        ...data,
        message: message,
      });
    },
    [data]
  );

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
  }, []);

  // 국가 변경 핸들러
  const handleCountryChange = useCallback(
    (e) => {
      const selectedCountryCode = e.target.value;
      setCountryCode(selectedCountryCode);

      // 전화번호 코드 추출 (괄호 안에 있는 값)
      const selectedOption = e.target.options[e.target.selectedIndex];
      const text = selectedOption.text;
      const phoneCodeMatch = text.match(/\(\+\d+\)/);
      const phoneCodeValue = phoneCodeMatch
        ? phoneCodeMatch[0].replace(/[\(\)]/g, "")
        : "";

      setPhoneCode(phoneCodeValue);

      // 데이터 상태 업데이트
      setData({
        ...data,
        country_code: selectedCountryCode,
        phone_code: phoneCodeValue,
      });
    },
    [data]
  );

  useEffect(() => {}, []);

  const sendEmail = async () => {
    const axios = require("axios").default;

    if (
      data.buyer_name === undefined ||
      data.buyer_name === "" ||
      data.buyer_name === null
    ) {
      Swal.fire("이름을 입력해주세요.");
      return;
    }

    if (
      data.company_name === undefined ||
      data.company_name === "" ||
      data.company_name === null
    ) {
      Swal.fire("회사명을 입력해주세요.");
      return;
    }

    if (data.email === undefined || data.email === "" || data.email === null) {
      Swal.fire("이메일을 입력해주세요.");
      return;
    }

    if (data.phone === undefined || data.phone === "" || data.phone === null) {
      Swal.fire("전화번호를 입력해주세요.");
      return;
    }

    // 체크박스 데이터 준비 (선택된 값의 텍스트 추출)
    const selectedInquiryTypes = [];
    const checkboxElements = document.querySelectorAll(
      '.register_inquiry_chk input[type="checkbox"]:checked'
    );
    checkboxElements.forEach((checkbox) => {
      if (checkbox.checked) {
        const label = checkbox.nextElementSibling.textContent;
        selectedInquiryTypes.push(label);
      }
    });

    // 최종 데이터 준비
    const emailData = {
      ...data,
      inquiry_types_text: selectedInquiryTypes.join(", "), // 문자열로 변환하여 추가
      // 이미 저장된 메시지와 체크박스 값을 유지
    };

    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/sendgrid/contactus`,
        emailData
      );
      if (res.data.status === 200) {
        Swal.fire("문의해 주셔서 감사합니다.").then(() => {
          window.location.replace("/ko");
        });
      }
    } catch (e) {
      Swal.fire("문의 등록에 실패하였습니다. 다시 시도해주세요.");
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
              <Box
                className="write-text"
                fontWeight="bold"
                style={{
                  paddingBottom: "30px",
                  borderBottom: "1px solid #bdc3c7",
                }}
              >
                문의하기
              </Box>
              <Box width="100%" mt="50px" className="register_form_bx">
                <Text className="register_tit">
                  이름<span>*</span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  placeholder="이름을 입력해 주세요"
                  value={userName}
                  onChange={handleUserName}
                />
                <Text className="register_tit">
                  회사명<span>*</span>
                </Text>
                <Input
                  className="write-subject"
                  placeholder="회사명을 입력해 주세요"
                  value={companyName}
                  onChange={handleCompanyName}
                />
                <Text className="register_tit">
                  이메일<span>*</span>
                </Text>
                <Input
                  className="write-subject"
                  placeholder="example@ondaparts.com"
                  value={companyMail}
                  onChange={handleCompanyMail}
                />
                <Text className="register_tit">
                  연락처<span>*</span>
                </Text>{" "}
                <div
                  style={{
                    color: "#333",
                    fontSize: "15px",
                    width: "100%",
                    maxWidth: "400px",
                    margin: "0 auto 20px",
                  }}
                  className="register_select_bx"
                >
                  <div style={{ display: "flex", marginBottom: "10px" }}>
                    <select
                      className="sc-TvIPl gqdPMO soso-select__select"
                      style={{
                        flex: "1",
                        border: "1px solid #333",
                        height: "40px",
                        borderRadius: "4px",
                        paddingLeft: "8px",
                      }}
                      value={countryCode}
                      onChange={handleCountryChange}
                    >
                      <option value="_undefined">- 국가 -</option>
                      <option value="GH">가나 🇬🇭 (+233)</option>
                      <option value="GA">가봉 🇬🇦 (+241)</option>
                      <option value="GY">가이아나 🇬🇾 (+592)</option>
                      <option value="GM">감비아 🇬🇲 (+220)</option>
                      <option value="GG">건지 🇬🇬 (+44)</option>
                      <option value="GP">과들루프 🇬🇵 (+590)</option>
                      <option value="GT">과테말라 🇬🇹 (+502)</option>
                      <option value="GU">괌 🇬🇺 (+1)</option>
                      <option value="GD">그레나다 🇬🇩 (+1)</option>
                      <option value="GR">그리스 🇬🇷 (+30)</option>
                      <option value="GL">그린란드 🇬🇱 (+299)</option>
                      <option value="GN">기니 🇬🇳 (+224)</option>
                      <option value="GW">기니비사우 🇬🇼 (+245)</option>
                      <option value="NA">나미비아 🇳🇦 (+264)</option>
                      <option value="NR">나우루 🇳🇷 (+674)</option>
                      <option value="NG">나이지리아 🇳🇬 (+234)</option>
                      <option value="SS">남수단 🇸🇸 (+211)</option>
                      <option value="ZA">남아프리카공화국 🇿🇦 (+27)</option>
                      <option value="NL">네덜란드 🇳🇱 (+31)</option>
                      <option value="NP">네팔 🇳🇵 (+977)</option>
                      <option value="NO">노르웨이 🇳🇴 (+47)</option>
                      <option value="NF">노퍽 섬 🇳🇫 (+672)</option>
                      <option value="NZ">뉴질랜드 🇳🇿 (+64)</option>
                      <option value="NC">뉴칼레도니아 🇳🇨 (+687)</option>
                      <option value="NU">니우에 🇳🇺 (+683)</option>
                      <option value="NE">니제르 🇳🇪 (+227)</option>
                      <option value="NI">니카라과 🇳🇮 (+505)</option>
                      <option value="TW">대만 🇹🇼 (+886)</option>
                      <option value="KR">대한민국 🇰🇷 (+82)</option>
                      <option value="DK">덴마크 🇩🇰 (+45)</option>
                      <option value="DM">도미니카 🇩🇲 (+1)</option>
                      <option value="DO">도미니카공화국 🇩🇴 (+1)</option>
                      <option value="DE">독일 🇩🇪 (+49)</option>
                      <option value="TL">동티모르 🇹🇱 (+670)</option>
                      <option value="LA">라오스 🇱🇦 (+856)</option>
                      <option value="LR">라이베리아 🇱🇷 (+231)</option>
                      <option value="LV">라트비아 🇱🇻 (+371)</option>
                      <option value="RU">러시아 🇷🇺 (+7)</option>
                      <option value="LB">레바논 🇱🇧 (+961)</option>
                      <option value="LS">레소토 🇱🇸 (+266)</option>
                      <option value="RE">레위니옹 🇷🇪 (+262)</option>
                      <option value="RO">루마니아 🇷🇴 (+40)</option>
                      <option value="LU">룩셈부르크 🇱🇺 (+352)</option>
                      <option value="RW">르완다 🇷🇼 (+250)</option>
                      <option value="LY">리비아 🇱🇾 (+218)</option>
                      <option value="LT">리투아니아 🇱🇹 (+370)</option>
                      <option value="LI">리히텐슈타인 🇱🇮 (+423)</option>
                      <option value="MG">마다가스카르 🇲🇬 (+261)</option>
                      <option value="MQ">마르티니크 🇲🇶 (+596)</option>
                      <option value="MH">마셜제도 🇲🇭 (+692)</option>
                      <option value="YT">마요트 🇾🇹 (+262)</option>
                      <option value="MO">마카오 🇲🇴 (+853)</option>
                      <option value="MK">마케도니아 🇲🇰 (+389)</option>
                      <option value="MW">말라위 🇲🇼 (+265)</option>
                      <option value="MY">말레이시아 🇲🇾 (+60)</option>
                      <option value="ML">말리 🇲🇱 (+223)</option>
                      <option value="IM">맨섬 🇮🇲 (+44)</option>
                      <option value="MX">멕시코 🇲🇽 (+52)</option>
                      <option value="MC">모나코 🇲🇨 (+377)</option>
                      <option value="MA">모로코 🇲🇦 (+212)</option>
                      <option value="MU">모리셔스 🇲🇺 (+230)</option>
                      <option value="MR">모리타니 🇲🇷 (+222)</option>
                      <option value="MZ">모잠비크 🇲🇿 (+258)</option>
                      <option value="MS">몬세라트 🇲🇸 (+1)</option>
                      <option value="ME">몬테네그로 🇲🇪 (+382)</option>
                      <option value="MD">몰도바 🇲🇩 (+373)</option>
                      <option value="MV">몰디브 🇲🇻 (+960)</option>
                      <option value="MT">몰타 🇲🇹 (+356)</option>
                      <option value="MN">몽골 🇲🇳 (+976)</option>
                      <option value="US">미국 🇺🇸 (+1)</option>
                      <option value="VI">미국령 버진아일랜드 🇻🇮 (+1)</option>
                      <option value="MM">미얀마 [버마] 🇲🇲 (+95)</option>
                      <option value="FM">미크로네시아 🇫🇲 (+691)</option>
                      <option value="VU">바누아투 🇻🇺 (+678)</option>
                      <option value="BH">바레인 🇧🇭 (+973)</option>
                      <option value="BB">바베이도스 🇧🇧 (+1)</option>
                      <option value="VA">바티칸 시국 🇻🇦 (+379)</option>
                      <option value="BS">바하마 🇧🇸 (+1)</option>
                      <option value="BD">방글라데시 🇧🇩 (+880)</option>
                      <option value="BM">버뮤다 🇧🇲 (+1)</option>
                      <option value="BJ">베냉 🇧🇯 (+229)</option>
                      <option value="VE">베네수엘라 🇻🇪 (+58)</option>
                      <option value="VN">베트남 🇻🇳 (+84)</option>
                      <option value="BE">벨기에 🇧🇪 (+32)</option>
                      <option value="BY">벨라루스 🇧🇾 (+375)</option>
                      <option value="BZ">벨리즈 🇧🇿 (+501)</option>
                      <option value="BQ">보네르 🇧🇶 (+599)</option>
                      <option value="BA">
                        보스니아-헤르체고비나 🇧🇦 (+387)
                      </option>
                      <option value="BW">보츠와나 🇧🇼 (+267)</option>
                      <option value="BO">볼리비아 🇧🇴 (+591)</option>
                      <option value="BI">부룬디 🇧🇮 (+257)</option>
                      <option value="BF">부르키나파소 🇧🇫 (+226)</option>
                      <option value="BT">부탄 🇧🇹 (+975)</option>
                      <option value="MP">북마리아나 제도 🇲🇵 (+1)</option>
                      <option value="KP">북한 🇰🇵 (+850)</option>
                      <option value="BG">불가리아 🇧🇬 (+359)</option>
                      <option value="BR">브라질 🇧🇷 (+55)</option>
                      <option value="BN">브루나이 🇧🇳 (+673)</option>
                      <option value="WS">사모아 🇼🇸 (+685)</option>
                      <option value="SA">사우디아라비아 🇸🇦 (+966)</option>
                      <option value="GS">
                        사우스조지아 사우스샌드위치 제도 🇬🇸 (+500)
                      </option>
                      <option value="SM">산마리노 🇸🇲 (+378)</option>
                      <option value="ST">상투메프린시페 🇸🇹 (+239)</option>
                      <option value="BL">생바르텔레미 🇧🇱 (+590)</option>
                      <option value="PM">생피에르미클롱 🇵🇲 (+508)</option>
                      <option value="EH">서사하라 🇪🇭 (+212)</option>
                      <option value="SN">세네갈 🇸🇳 (+221)</option>
                      <option value="RS">세르비아 🇷🇸 (+381)</option>
                      <option value="SC">세이셸 🇸🇨 (+248)</option>
                      <option value="LC">세인트루시아 🇱🇨 (+1)</option>
                      <option value="MF">세인트마틴 🇲🇫 (+590)</option>
                      <option value="VC">세인트빈센트그레나딘 🇻🇨 (+1)</option>
                      <option value="KN">세인트키츠네비스 🇰🇳 (+1)</option>
                      <option value="SH">세인트헬레나 🇸🇭 (+290)</option>
                      <option value="SO">소말리아 🇸🇴 (+252)</option>
                      <option value="SB">솔로몬 제도 🇸🇧 (+677)</option>
                      <option value="SD">수단 🇸🇩 (+249)</option>
                      <option value="SR">수리남 🇸🇷 (+597)</option>
                      <option value="LK">스리랑카 🇱🇰 (+94)</option>
                      <option value="SJ">
                        스발바르 얀마옌 제도 🇸🇯 (+4779)
                      </option>
                      <option value="SZ">스와질란드 🇸🇿 (+268)</option>
                      <option value="SE">스웨덴 🇸🇪 (+46)</option>
                      <option value="CH">스위스 🇨🇭 (+41)</option>
                      <option value="ES">스페인 🇪🇸 (+34)</option>
                      <option value="SK">슬로바키아 🇸🇰 (+421)</option>
                      <option value="SI">슬로베니아 🇸🇮 (+386)</option>
                      <option value="SY">시리아 🇸🇾 (+963)</option>
                      <option value="SL">시에라리온 🇸🇱 (+232)</option>
                      <option value="SX">신트마르턴 🇸🇽 (+1)</option>
                      <option value="SG">싱가포르 🇸🇬 (+65)</option>
                      <option value="AE">아랍 에미리트 연합국 🇦🇪 (+971)</option>
                      <option value="AW">아루바 🇦🇼 (+297)</option>
                      <option value="AM">아르메니아 🇦🇲 (+374)</option>
                      <option value="AR">아르헨티나 🇦🇷 (+54)</option>
                      <option value="AS">아메리칸사모아 🇦🇸 (+1)</option>
                      <option value="IS">아이슬란드 🇮🇸 (+354)</option>
                      <option value="HT">아이티 🇭🇹 (+509)</option>
                      <option value="IE">아일랜드 🇮🇪 (+353)</option>
                      <option value="AZ">아제르바이잔 🇦🇿 (+994)</option>
                      <option value="AF">아프가니스탄 🇦🇫 (+93)</option>
                      <option value="AD">안도라 🇦🇩 (+376)</option>
                      <option value="AL">알바니아 🇦🇱 (+355)</option>
                      <option value="DZ">알제리 🇩🇿 (+213)</option>
                      <option value="AO">앙골라 🇦🇴 (+244)</option>
                      <option value="AG">앤티가바부다 🇦🇬 (+1)</option>
                      <option value="AI">앵귈라 🇦🇮 (+1)</option>
                      <option value="ER">에리트레아 🇪🇷 (+291)</option>
                      <option value="EE">에스토니아 🇪🇪 (+372)</option>
                      <option value="EC">에콰도르 🇪🇨 (+593)</option>
                      <option value="ET">에티오피아 🇪🇹 (+251)</option>
                      <option value="SV">엘살바도르 🇸🇻 (+503)</option>
                      <option value="GB">영국 🇬🇧 (+44)</option>
                      <option value="VG">영국령 버진아일랜드 🇻🇬 (+1)</option>
                      <option value="IO">영국령 인도양 지역 🇮🇴 (+246)</option>
                      <option value="YE">예멘 🇾🇪 (+967)</option>
                      <option value="OM">오만 🇴🇲 (+968)</option>
                      <option value="AT">오스트리아 🇦🇹 (+43)</option>
                      <option value="HN">온두라스 🇭🇳 (+504)</option>
                      <option value="AX">올란드 🇦🇽 (+358)</option>
                      <option value="JO">요르단 🇯🇴 (+962)</option>
                      <option value="UG">우간다 🇺🇬 (+256)</option>
                      <option value="UY">우루과이 🇺🇾 (+598)</option>
                      <option value="UZ">우즈베키스탄 🇺🇿 (+998)</option>
                      <option value="UA">우크라이나 🇺🇦 (+380)</option>
                      <option value="WF">월리스푸투나제도 🇼🇫 (+681)</option>
                      <option value="IQ">이라크 🇮🇶 (+964)</option>
                      <option value="IR">이란 🇮🇷 (+98)</option>
                      <option value="IL">이스라엘 🇮🇱 (+972)</option>
                      <option value="EG">이집트 🇪🇬 (+20)</option>
                      <option value="IT">이탈리아 🇮🇹 (+39)</option>
                      <option value="IN">인도 🇮🇳 (+91)</option>
                      <option value="ID">인도네시아 🇮🇩 (+62)</option>
                      <option value="JP">일본 🇯🇵 (+81)</option>
                      <option value="JM">자메이카 🇯🇲 (+1)</option>
                      <option value="ZM">잠비아 🇿🇲 (+260)</option>
                      <option value="JE">저지 🇯🇪 (+44)</option>
                      <option value="GQ">적도기니 🇬🇶 (+240)</option>
                      <option value="GE">조지아 🇬🇪 (+995)</option>
                      <option value="CN">중국 🇨🇳 (+86)</option>
                      <option value="CF">중앙아프리카 공화국 🇨🇫 (+236)</option>
                      <option value="DJ">지부티 🇩🇯 (+253)</option>
                      <option value="GI">지브롤터 🇬🇮 (+350)</option>
                      <option value="ZW">짐바브웨 🇿🇼 (+263)</option>
                      <option value="TD">차드 🇹🇩 (+235)</option>
                      <option value="CZ">체코 🇨🇿 (+420)</option>
                      <option value="CL">칠레 🇨🇱 (+56)</option>
                      <option value="CM">카메룬 🇨🇲 (+237)</option>
                      <option value="CV">카보베르데 🇨🇻 (+238)</option>
                      <option value="KZ">카자흐스탄 🇰🇿 (+7)</option>
                      <option value="QA">카타르 🇶🇦 (+974)</option>
                      <option value="KH">캄보디아 🇰🇭 (+855)</option>
                      <option value="CA">캐나다 🇨🇦 (+1)</option>
                      <option value="KE">케냐 🇰🇪 (+254)</option>
                      <option value="KY">케이맨 제도 🇰🇾 (+1)</option>
                      <option value="KM">코모로 🇰🇲 (+269)</option>
                      <option value="XK">코소보 🇽🇰 (+383)</option>
                      <option value="CR">코스타리카 🇨🇷 (+506)</option>
                      <option value="CC">코코스 [킬링] 제도 🇨🇨 (+61)</option>
                      <option value="CI">코트디부아르 🇨🇮 (+225)</option>
                      <option value="CO">콜롬비아 🇨🇴 (+57)</option>
                      <option value="CG">콩고 🇨🇬 (+242)</option>
                      <option value="CD">콩고민주공화국 🇨🇩 (+243)</option>
                      <option value="CU">쿠바 🇨🇺 (+53)</option>
                      <option value="KW">쿠웨이트 🇰🇼 (+965)</option>
                      <option value="CK">쿡 제도 🇨🇰 (+682)</option>
                      <option value="CW">퀴라소 🇨🇼 (+599)</option>
                      <option value="HR">크로아티아 🇭🇷 (+385)</option>
                      <option value="CX">크리스마스 아일랜드 🇨🇽 (+61)</option>
                      <option value="KG">키르기스스탄 🇰🇬 (+996)</option>
                      <option value="KI">키리바시 🇰🇮 (+686)</option>
                      <option value="CY">키프로스 🇨🇾 (+357)</option>
                      <option value="TJ">타지키스탄 🇹🇯 (+992)</option>
                      <option value="TZ">탄자니아 🇹🇿 (+255)</option>
                      <option value="TH">태국 🇹🇭 (+66)</option>
                      <option value="TC">터크스 케이커스 제도 🇹🇨 (+1)</option>
                      <option value="TG">토고 🇹🇬 (+228)</option>
                      <option value="TK">토켈라우 🇹🇰 (+690)</option>
                      <option value="TO">통가 🇹🇴 (+676)</option>
                      <option value="TM">투르크메니스탄 🇹🇲 (+993)</option>
                      <option value="TV">투발루 🇹🇻 (+688)</option>
                      <option value="TN">튀니지 🇹🇳 (+216)</option>
                      <option value="TR">튀르키예 🇹🇷 (+90)</option>
                      <option value="TT">트리니다드토바고 🇹🇹 (+1)</option>
                      <option value="PA">파나마 🇵🇦 (+507)</option>
                      <option value="PY">파라과이 🇵🇾 (+595)</option>
                      <option value="PK">파키스탄 🇵🇰 (+92)</option>
                      <option value="PG">파푸아뉴기니 🇵🇬 (+675)</option>
                      <option value="PW">팔라우 🇵🇼 (+680)</option>
                      <option value="PS">팔레스타인 🇵🇸 (+970)</option>
                      <option value="FO">페로제도 🇫🇴 (+298)</option>
                      <option value="PE">페루 🇵🇪 (+51)</option>
                      <option value="PT">포르투갈 🇵🇹 (+351)</option>
                      <option value="FK">포클랜드 제도 🇫🇰 (+500)</option>
                      <option value="PL">폴란드 🇵🇱 (+48)</option>
                      <option value="PR">푸에르토리코 🇵🇷 (+1)</option>
                      <option value="FR">프랑스 🇫🇷 (+33)</option>
                      <option value="GF">프랑스령 기아나 🇬🇫 (+594)</option>
                      <option value="PF">프랑스령 폴리네시아 🇵🇫 (+689)</option>
                      <option value="FJ">피지 🇫🇯 (+679)</option>
                      <option value="FI">핀란드 🇫🇮 (+358)</option>
                      <option value="PH">필리핀 🇵🇭 (+63)</option>
                      <option value="PN">핏케언 제도 🇵🇳 (+64)</option>
                      <option value="HU">헝가리 🇭🇺 (+36)</option>
                      <option value="AU">호주 🇦🇺 (+61)</option>
                      <option value="HK">홍콩 🇭🇰 (+852)</option>
                    </select>
                  </div>

                  <Input
                    className="write-subject phone_number"
                    placeholder="전화번호를 입력해 주세요."
                    value={companyNumber}
                    onChange={handleCompanyNumber}
                    onKeyUp={handleNumberCheck}
                  />
                </div>
                <Text className="register_tit">문의 유형을 선택하세요.</Text>
                <div className="register_inquiry_chk">
                  <div>
                    <input
                      type="checkbox"
                      value="sourcing"
                      checked={checkboxes.sourcing}
                      onChange={handleCheckboxChange}
                    />
                    <label>구매 및 조달</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="sales"
                      checked={checkboxes.sales}
                      onChange={handleCheckboxChange}
                    />
                    <label>판매</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="inventory data"
                      checked={checkboxes["inventory data"]}
                      onChange={handleCheckboxChange}
                    />
                    <label>재고 데이터</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="others"
                      checked={checkboxes.others}
                      onChange={handleCheckboxChange}
                    />
                    <label>기타</label>
                  </div>
                </div>
                <div className="register_inquiry_answer">
                  <p>
                    온다파츠 마켓플레이스 광고 문의는 support@partsgo.co.kr로
                    이메일 주시면 더 빠르게 답변받으실 수 있습니다.
                  </p>
                  <span>문의 내용을 작성해주세요.</span>
                  <Textarea
                    className="write-content"
                    placeholder="더 나은 서비스를 제공할 수 있도록 최대한 자세하게 내용을 작성해주세요."
                    value={inquiryMessage}
                    onChange={handleInquiryMessage}
                  />
                </div>
              </Box>

              <Button
                className="write-register-btn"
                onClick={() => sendEmail()}
              >
                문의하기
              </Button>
            </Box>
          </Flex>
        </Box>
        <Box className="bg_register"></Box>
      </Box>
    </BaseLayout>
  );
}
