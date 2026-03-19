import { Box, Input, Textarea, Flex, Button, Text } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import BaseLayout from "../../../components/base_layout_global";
import Swal from "sweetalert2";
import { authLogin } from "../../../provider/auth";
import { SetToken, SetCookie } from "../../../provider/common";

export default function ContactUsEN() {
  //Company name
  const [companyName, setCompanyName] = useState("");
  //User name
  const [userName, setUserName] = useState("");
  // Contact number
  const [companyNumber, setCompanyNumber] = useState("");
  // Email
  const [companyMail, setCompanyMail] = useState("");
  // Country code
  const [countryCode, setCountryCode] = useState("US");
  // Phone country code
  const [phoneCode, setPhoneCode] = useState("+1");
  // Checkbox state management
  const [checkboxes, setCheckboxes] = useState({
    sourcing: false,
    sales: false,
    "inventory data": false,
    others: false,
  });
  // Inquiry message
  const [inquiryMessage, setInquiryMessage] = useState("");

  // Data container
  const [data, setData] = useState({
    buyer_name: "",
    email: "",
    phone: "",
    company_name: "",
    category: "유통사",
    private: "Y",
    password: "",
    country_code: "US",
    phone_code: "+1",
    inquiry_types: [],
    message: "",
  });

  // Company name handler
  const handleCompanyName = useCallback(
    (e) => {
      data.company_name = e.target.value;
      setCompanyName(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  // User name handler
  const handleUserName = useCallback(
    (e) => {
      data.buyer_name = e.target.value;
      setUserName(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  // Contact number handler
  const handleCompanyNumber = useCallback(
    (e) => {
      data.phone = e.target.value;
      setCompanyNumber(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  // Email handler
  const handleCompanyMail = useCallback(
    (e) => {
      data.email = e.target.value;
      setCompanyMail(e.target.value);
      setData({ ...data });
    },
    [data]
  );

  // Checkbox handler
  const handleCheckboxChange = useCallback(
    (e) => {
      const { value, checked } = e.target;

      // Update checkbox state
      setCheckboxes((prev) => ({
        ...prev,
        [value]: checked,
      }));

      // Update data object
      let updatedInquiryTypes = [...data.inquiry_types];

      if (checked) {
        // Add to array if checked
        if (!updatedInquiryTypes.includes(value)) {
          updatedInquiryTypes.push(value);
        }
      } else {
        // Remove from array if unchecked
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

  // Inquiry message handler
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

  // Contact number character check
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
  }, []);

  // Country change handler
  const handleCountryChange = useCallback(
    (e) => {
      const selectedCountryCode = e.target.value;
      setCountryCode(selectedCountryCode);

      // Extract phone code (the value in parentheses)
      const selectedOption = e.target.options[e.target.selectedIndex];
      const text = selectedOption.text;
      const phoneCodeMatch = text.match(/\(\+\d+\)/);
      const phoneCodeValue = phoneCodeMatch
        ? phoneCodeMatch[0].replace(/[\(\)]/g, "")
        : "";

      setPhoneCode(phoneCodeValue);

      // Update data state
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

    if (data.email === undefined || data.email === "" || data.email === null) {
      Swal.fire("Please enter your email.");
      return;
    }

    if (data.phone === undefined || data.phone === "" || data.phone === null) {
      Swal.fire("Please enter your phone number.");
      return;
    }

    // Prepare checkbox data (extract selected values' text)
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

    // Prepare final data
    const emailData = {
      ...data,
      inquiry_types_text: selectedInquiryTypes.join(", "), // Convert to string
      // Maintain already saved message and checkbox values
    };

    try {
      const res = await axios.post(
        process.env.ONDA_API_URL + `/api/sendgrid/contactus`,
        emailData
      );

      if (res.data.status === 200) {
        Swal.fire("Thanks for reaching out.").then(() => {
          window.location.replace("/");
        });
      }
    } catch (e) {
      Swal.fire("An error occurred. Please try again.");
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
                Contact us
              </Box>
              <Box width="100%" mt="50px" className="register_form_bx">
                <Text className="register_tit">
                  Name<span>*</span>
                </Text>{" "}
                <Input
                  className="write-subject"
                  placeholder="Enter your name"
                  value={userName}
                  onChange={handleUserName}
                />
                <Text className="register_tit">
                  Company Name<span>*</span>
                </Text>
                <Input
                  className="write-subject"
                  placeholder="Enter your company name"
                  value={companyName}
                  onChange={handleCompanyName}
                />
                <Text className="register_tit">
                  Email<span>*</span>
                </Text>
                <Input
                  className="write-subject"
                  placeholder="example@ondaparts.com"
                  value={companyMail}
                  onChange={handleCompanyMail}
                />
                <Text className="register_tit">
                  Phone Number<span>*</span>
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
                  <div style={{ marginBottom: "10px" }}>
                    <select
                      className="sc-TvIPl gqdPMO soso-select__select"
                      style={{
                        flex: "1",
                        border: "1px solid #333",
                        height: "40px",
                        borderRadius: "4px",
                        paddingLeft: "8px",
                        width: "100%",
                      }}
                      value={countryCode}
                      onChange={handleCountryChange}
                    >
                      <option value="_undefined">- Country -</option>
                      <option value="GH">Ghana 🇬🇭 (+233)</option>
                      <option value="GA">Gabon 🇬🇦 (+241)</option>
                      <option value="GY">Guyana 🇬🇾 (+592)</option>
                      <option value="GM">Gambia 🇬🇲 (+220)</option>
                      <option value="GG">Guernsey 🇬🇬 (+44)</option>
                      <option value="GP">Guadeloupe 🇬🇵 (+590)</option>
                      <option value="GT">Guatemala 🇬🇹 (+502)</option>
                      <option value="GU">Guam 🇬🇺 (+1)</option>
                      <option value="GD">Grenada 🇬🇩 (+1)</option>
                      <option value="GR">Greece 🇬🇷 (+30)</option>
                      <option value="GL">Greenland 🇬🇱 (+299)</option>
                      <option value="GN">Guinea 🇬🇳 (+224)</option>
                      <option value="GW">Guinea-Bissau 🇬🇼 (+245)</option>
                      <option value="NA">Namibia 🇳🇦 (+264)</option>
                      <option value="NR">Nauru 🇳🇷 (+674)</option>
                      <option value="NG">Nigeria 🇳🇬 (+234)</option>
                      <option value="SS">South Sudan 🇸🇸 (+211)</option>
                      <option value="ZA">South Africa 🇿🇦 (+27)</option>
                      <option value="NL">Netherlands 🇳🇱 (+31)</option>
                      <option value="NP">Nepal 🇳🇵 (+977)</option>
                      <option value="NO">Norway 🇳🇴 (+47)</option>
                      <option value="NF">Norfolk Island 🇳🇫 (+672)</option>
                      <option value="NZ">New Zealand 🇳🇿 (+64)</option>
                      <option value="NC">New Caledonia 🇳🇨 (+687)</option>
                      <option value="NU">Niue 🇳🇺 (+683)</option>
                      <option value="NE">Niger 🇳🇪 (+227)</option>
                      <option value="NI">Nicaragua 🇳🇮 (+505)</option>
                      <option value="TW">Taiwan 🇹🇼 (+886)</option>
                      <option value="KR">South Korea 🇰🇷 (+82)</option>
                      <option value="DK">Denmark 🇩🇰 (+45)</option>
                      <option value="DM">Dominica 🇩🇲 (+1)</option>
                      <option value="DO">Dominican Republic 🇩🇴 (+1)</option>
                      <option value="DE">Germany 🇩🇪 (+49)</option>
                      <option value="TL">East Timor 🇹🇱 (+670)</option>
                      <option value="LA">Laos 🇱🇦 (+856)</option>
                      <option value="LR">Liberia 🇱🇷 (+231)</option>
                      <option value="LV">Latvia 🇱🇻 (+371)</option>
                      <option value="RU">Russia 🇷🇺 (+7)</option>
                      <option value="LB">Lebanon 🇱🇧 (+961)</option>
                      <option value="LS">Lesotho 🇱🇸 (+266)</option>
                      <option value="RE">Réunion 🇷🇪 (+262)</option>
                      <option value="RO">Romania 🇷🇴 (+40)</option>
                      <option value="LU">Luxembourg 🇱🇺 (+352)</option>
                      <option value="RW">Rwanda 🇷🇼 (+250)</option>
                      <option value="LY">Libya 🇱🇾 (+218)</option>
                      <option value="LT">Lithuania 🇱🇹 (+370)</option>
                      <option value="LI">Liechtenstein 🇱🇮 (+423)</option>
                      <option value="MG">Madagascar 🇲🇬 (+261)</option>
                      <option value="MQ">Martinique 🇲🇶 (+596)</option>
                      <option value="MH">Marshall Islands 🇲🇭 (+692)</option>
                      <option value="YT">Mayotte 🇾🇹 (+262)</option>
                      <option value="MO">Macau 🇲🇴 (+853)</option>
                      <option value="MK">Macedonia 🇲🇰 (+389)</option>
                      <option value="MW">Malawi 🇲🇼 (+265)</option>
                      <option value="MY">Malaysia 🇲🇾 (+60)</option>
                      <option value="ML">Mali 🇲🇱 (+223)</option>
                      <option value="IM">Isle of Man 🇮🇲 (+44)</option>
                      <option value="MX">Mexico 🇲🇽 (+52)</option>
                      <option value="MC">Monaco 🇲🇨 (+377)</option>
                      <option value="MA">Morocco 🇲🇦 (+212)</option>
                      <option value="MU">Mauritius 🇲🇺 (+230)</option>
                      <option value="MR">Mauritania 🇲🇷 (+222)</option>
                      <option value="MZ">Mozambique 🇲🇿 (+258)</option>
                      <option value="MS">Montserrat 🇲🇸 (+1)</option>
                      <option value="ME">Montenegro 🇲🇪 (+382)</option>
                      <option value="MD">Moldova 🇲🇩 (+373)</option>
                      <option value="MV">Maldives 🇲🇻 (+960)</option>
                      <option value="MT">Malta 🇲🇹 (+356)</option>
                      <option value="MN">Mongolia 🇲🇳 (+976)</option>
                      <option value="US">United States 🇺🇸 (+1)</option>
                      <option value="VI">U.S. Virgin Islands 🇻🇮 (+1)</option>
                      <option value="MM">Myanmar [Burma] 🇲🇲 (+95)</option>
                      <option value="FM">Micronesia 🇫🇲 (+691)</option>
                      <option value="VU">Vanuatu 🇻🇺 (+678)</option>
                      <option value="BH">Bahrain 🇧🇭 (+973)</option>
                      <option value="BB">Barbados 🇧🇧 (+1)</option>
                      <option value="VA">Vatican City 🇻🇦 (+379)</option>
                      <option value="BS">Bahamas 🇧🇸 (+1)</option>
                      <option value="BD">Bangladesh 🇧🇩 (+880)</option>
                      <option value="BM">Bermuda 🇧🇲 (+1)</option>
                      <option value="BJ">Benin 🇧🇯 (+229)</option>
                      <option value="VE">Venezuela 🇻🇪 (+58)</option>
                      <option value="VN">Vietnam 🇻🇳 (+84)</option>
                      <option value="BE">Belgium 🇧🇪 (+32)</option>
                      <option value="BY">Belarus 🇧🇾 (+375)</option>
                      <option value="BZ">Belize 🇧🇿 (+501)</option>
                      <option value="BQ">Bonaire 🇧🇶 (+599)</option>
                      <option value="BA">Bosnia & Herzegovina 🇧🇦 (+387)</option>
                      <option value="BW">Botswana 🇧🇼 (+267)</option>
                      <option value="BO">Bolivia 🇧🇴 (+591)</option>
                      <option value="BI">Burundi 🇧🇮 (+257)</option>
                      <option value="BF">Burkina Faso 🇧🇫 (+226)</option>
                      <option value="BT">Bhutan 🇧🇹 (+975)</option>
                      <option value="MP">
                        Northern Mariana Islands 🇲🇵 (+1)
                      </option>
                      <option value="KP">North Korea 🇰🇵 (+850)</option>
                      <option value="BG">Bulgaria 🇧🇬 (+359)</option>
                      <option value="BR">Brazil 🇧🇷 (+55)</option>
                      <option value="BN">Brunei 🇧🇳 (+673)</option>
                      <option value="WS">Samoa 🇼🇸 (+685)</option>
                      <option value="SA">Saudi Arabia 🇸🇦 (+966)</option>
                      <option value="GS">
                        South Georgia & South Sandwich Islands 🇬🇸 (+500)
                      </option>
                      <option value="SM">San Marino 🇸🇲 (+378)</option>
                      <option value="ST">São Tomé & Príncipe 🇸🇹 (+239)</option>
                      <option value="BL">St. Barthélemy 🇧🇱 (+590)</option>
                      <option value="PM">
                        St. Pierre & Miquelon 🇵🇲 (+508)
                      </option>
                      <option value="EH">Western Sahara 🇪🇭 (+212)</option>
                      <option value="SN">Senegal 🇸🇳 (+221)</option>
                      <option value="RS">Serbia 🇷🇸 (+381)</option>
                      <option value="SC">Seychelles 🇸🇨 (+248)</option>
                      <option value="LC">St. Lucia 🇱🇨 (+1)</option>
                      <option value="MF">St. Martin 🇲🇫 (+590)</option>
                      <option value="VC">
                        St. Vincent & Grenadines 🇻🇨 (+1)
                      </option>
                      <option value="KN">St. Kitts & Nevis 🇰🇳 (+1)</option>
                      <option value="SH">St. Helena 🇸🇭 (+290)</option>
                      <option value="SO">Somalia 🇸🇴 (+252)</option>
                      <option value="SB">Solomon Islands 🇸🇧 (+677)</option>
                      <option value="SD">Sudan 🇸🇩 (+249)</option>
                      <option value="SR">Suriname 🇸🇷 (+597)</option>
                      <option value="LK">Sri Lanka 🇱🇰 (+94)</option>
                      <option value="SJ">
                        Svalbard & Jan Mayen 🇸🇯 (+4779)
                      </option>
                      <option value="SZ">Swaziland 🇸🇿 (+268)</option>
                      <option value="SE">Sweden 🇸🇪 (+46)</option>
                      <option value="CH">Switzerland 🇨🇭 (+41)</option>
                      <option value="ES">Spain 🇪🇸 (+34)</option>
                      <option value="SK">Slovakia 🇸🇰 (+421)</option>
                      <option value="SI">Slovenia 🇸🇮 (+386)</option>
                      <option value="SY">Syria 🇸🇾 (+963)</option>
                      <option value="SL">Sierra Leone 🇸🇱 (+232)</option>
                      <option value="SX">Sint Maarten 🇸🇽 (+1)</option>
                      <option value="SG">Singapore 🇸🇬 (+65)</option>
                      <option value="AE">United Arab Emirates 🇦🇪 (+971)</option>
                      <option value="AW">Aruba 🇦🇼 (+297)</option>
                      <option value="AM">Armenia 🇦🇲 (+374)</option>
                      <option value="AR">Argentina 🇦🇷 (+54)</option>
                      <option value="AS">American Samoa 🇦🇸 (+1)</option>
                      <option value="IS">Iceland 🇮🇸 (+354)</option>
                      <option value="HT">Haiti 🇭🇹 (+509)</option>
                      <option value="IE">Ireland 🇮🇪 (+353)</option>
                      <option value="AZ">Azerbaijan 🇦🇿 (+994)</option>
                      <option value="AF">Afghanistan 🇦🇫 (+93)</option>
                      <option value="AD">Andorra 🇦🇩 (+376)</option>
                      <option value="AL">Albania 🇦🇱 (+355)</option>
                      <option value="DZ">Algeria 🇩🇿 (+213)</option>
                      <option value="AO">Angola 🇦🇴 (+244)</option>
                      <option value="AG">Antigua & Barbuda 🇦🇬 (+1)</option>
                      <option value="AI">Anguilla 🇦🇮 (+1)</option>
                      <option value="ER">Eritrea 🇪🇷 (+291)</option>
                      <option value="EE">Estonia 🇪🇪 (+372)</option>
                      <option value="EC">Ecuador 🇪🇨 (+593)</option>
                      <option value="ET">Ethiopia 🇪🇹 (+251)</option>
                      <option value="SV">El Salvador 🇸🇻 (+503)</option>
                      <option value="GB">United Kingdom 🇬🇧 (+44)</option>
                      <option value="VG">British Virgin Islands 🇻🇬 (+1)</option>
                      <option value="IO">
                        British Indian Ocean Territory 🇮🇴 (+246)
                      </option>
                      <option value="YE">Yemen 🇾🇪 (+967)</option>
                      <option value="OM">Oman 🇴🇲 (+968)</option>
                      <option value="AT">Austria 🇦🇹 (+43)</option>
                      <option value="HN">Honduras 🇭🇳 (+504)</option>
                      <option value="AX">Åland Islands 🇦🇽 (+358)</option>
                      <option value="JO">Jordan 🇯🇴 (+962)</option>
                      <option value="UG">Uganda 🇺🇬 (+256)</option>
                      <option value="UY">Uruguay 🇺🇾 (+598)</option>
                      <option value="UZ">Uzbekistan 🇺🇿 (+998)</option>
                      <option value="UA">Ukraine 🇺🇦 (+380)</option>
                      <option value="WF">Wallis & Futuna 🇼🇫 (+681)</option>
                      <option value="IQ">Iraq 🇮🇶 (+964)</option>
                      <option value="IR">Iran 🇮🇷 (+98)</option>
                      <option value="IL">Israel 🇮🇱 (+972)</option>
                      <option value="EG">Egypt 🇪🇬 (+20)</option>
                      <option value="IT">Italy 🇮🇹 (+39)</option>
                      <option value="IN">India 🇮🇳 (+91)</option>
                      <option value="ID">Indonesia 🇮🇩 (+62)</option>
                      <option value="JP">Japan 🇯🇵 (+81)</option>
                      <option value="JM">Jamaica 🇯🇲 (+1)</option>
                      <option value="ZM">Zambia 🇿🇲 (+260)</option>
                      <option value="JE">Jersey 🇯🇪 (+44)</option>
                      <option value="GQ">Equatorial Guinea 🇬🇶 (+240)</option>
                      <option value="GE">Georgia 🇬🇪 (+995)</option>
                      <option value="CN">China 🇨🇳 (+86)</option>
                      <option value="CF">
                        Central African Republic 🇨🇫 (+236)
                      </option>
                      <option value="DJ">Djibouti 🇩🇯 (+253)</option>
                      <option value="GI">Gibraltar 🇬🇮 (+350)</option>
                      <option value="ZW">Zimbabwe 🇿🇼 (+263)</option>
                      <option value="TD">Chad 🇹🇩 (+235)</option>
                      <option value="CZ">Czech Republic 🇨🇿 (+420)</option>
                      <option value="CL">Chile 🇨🇱 (+56)</option>
                      <option value="CM">Cameroon 🇨🇲 (+237)</option>
                      <option value="CV">Cape Verde 🇨🇻 (+238)</option>
                      <option value="KZ">Kazakhstan 🇰🇿 (+7)</option>
                      <option value="QA">Qatar 🇶🇦 (+974)</option>
                      <option value="KH">Cambodia 🇰🇭 (+855)</option>
                      <option value="CA">Canada 🇨🇦 (+1)</option>
                      <option value="KE">Kenya 🇰🇪 (+254)</option>
                      <option value="KY">Cayman Islands 🇰🇾 (+1)</option>
                      <option value="KM">Comoros 🇰🇲 (+269)</option>
                      <option value="XK">Kosovo 🇽🇰 (+383)</option>
                      <option value="CR">Costa Rica 🇨🇷 (+506)</option>
                      <option value="CC">
                        Cocos [Keeling] Islands 🇨🇨 (+61)
                      </option>
                      <option value="CI">Côte d'Ivoire 🇨🇮 (+225)</option>
                      <option value="CO">Colombia 🇨🇴 (+57)</option>
                      <option value="CG">Congo - Brazzaville 🇨🇬 (+242)</option>
                      <option value="CD">Congo - Kinshasa 🇨🇩 (+243)</option>
                      <option value="CU">Cuba 🇨🇺 (+53)</option>
                      <option value="KW">Kuwait 🇰🇼 (+965)</option>
                      <option value="CK">Cook Islands 🇨🇰 (+682)</option>
                      <option value="CW">Curaçao 🇨🇼 (+599)</option>
                      <option value="HR">Croatia 🇭🇷 (+385)</option>
                      <option value="CX">Christmas Island 🇨🇽 (+61)</option>
                      <option value="KG">Kyrgyzstan 🇰🇬 (+996)</option>
                      <option value="KI">Kiribati 🇰🇮 (+686)</option>
                      <option value="CY">Cyprus 🇨🇾 (+357)</option>
                      <option value="TJ">Tajikistan 🇹🇯 (+992)</option>
                      <option value="TZ">Tanzania 🇹🇿 (+255)</option>
                      <option value="TH">Thailand 🇹🇭 (+66)</option>
                      <option value="TC">Turks & Caicos Islands 🇹🇨 (+1)</option>
                      <option value="TG">Togo 🇹🇬 (+228)</option>
                      <option value="TK">Tokelau 🇹🇰 (+690)</option>
                      <option value="TO">Tonga 🇹🇴 (+676)</option>
                      <option value="TM">Turkmenistan 🇹🇲 (+993)</option>
                      <option value="TV">Tuvalu 🇹🇻 (+688)</option>
                      <option value="TN">Tunisia 🇹🇳 (+216)</option>
                      <option value="TR">Turkey 🇹🇷 (+90)</option>
                      <option value="TT">Trinidad & Tobago 🇹🇹 (+1)</option>
                      <option value="PA">Panama 🇵🇦 (+507)</option>
                      <option value="PY">Paraguay 🇵🇾 (+595)</option>
                      <option value="PK">Pakistan 🇵🇰 (+92)</option>
                      <option value="PG">Papua New Guinea 🇵🇬 (+675)</option>
                      <option value="PW">Palau 🇵🇼 (+680)</option>
                      <option value="PS">Palestine 🇵🇸 (+970)</option>
                      <option value="FO">Faroe Islands 🇫🇴 (+298)</option>
                      <option value="PE">Peru 🇵🇪 (+51)</option>
                      <option value="PT">Portugal 🇵🇹 (+351)</option>
                      <option value="FK">Falkland Islands 🇫🇰 (+500)</option>
                      <option value="PL">Poland 🇵🇱 (+48)</option>
                      <option value="PR">Puerto Rico 🇵🇷 (+1)</option>
                      <option value="FR">France 🇫🇷 (+33)</option>
                      <option value="GF">French Guiana 🇬🇫 (+594)</option>
                      <option value="PF">French Polynesia 🇵🇫 (+689)</option>
                      <option value="FJ">Fiji 🇫🇯 (+679)</option>
                      <option value="FI">Finland 🇫🇮 (+358)</option>
                      <option value="PH">Philippines 🇵🇭 (+63)</option>
                      <option value="PN">Pitcairn Islands 🇵🇳 (+64)</option>
                      <option value="HU">Hungary 🇭🇺 (+36)</option>
                      <option value="AU">Australia 🇦🇺 (+61)</option>
                      <option value="HK">Hong Kong 🇭🇰 (+852)</option>
                    </select>
                  </div>

                  <Input
                    className="write-subject phone_number"
                    placeholder="Enter your phone number"
                    value={companyNumber}
                    onChange={handleCompanyNumber}
                    onKeyUp={handleNumberCheck}
                  />
                </div>
                <Text className="register_tit">
                  Select the context of this inquiry
                </Text>
                <div className="register_inquiry_chk">
                  <div>
                    <input
                      type="checkbox"
                      value="sourcing"
                      checked={checkboxes.sourcing}
                      onChange={handleCheckboxChange}
                    />
                    <label>Sourcing</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="sales"
                      checked={checkboxes.sales}
                      onChange={handleCheckboxChange}
                    />
                    <label>Sales</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="inventory data"
                      checked={checkboxes["inventory data"]}
                      onChange={handleCheckboxChange}
                    />
                    <label>Inventory Data</label>
                  </div>
                  <div>
                    <input
                      type="checkbox"
                      value="others"
                      checked={checkboxes.others}
                      onChange={handleCheckboxChange}
                    />
                    <label>Others</label>
                  </div>
                </div>
                <div className="register_inquiry_answer">
                  <p>
                    If you want to contact for Advertising on Ondaparts
                    Marketplace, it is faster to email support@partsgo.co.kr
                  </p>
                  <span>Write down your message</span>
                  <Textarea
                    className="write-content"
                    placeholder="Please specify the details as much as you can so that we can serve you better"
                    value={inquiryMessage}
                    onChange={handleInquiryMessage}
                  />
                </div>
              </Box>

              <Button
                className="write-register-btn"
                onClick={() => sendEmail()}
              >
                Send Inquiry
              </Button>
            </Box>
          </Flex>
        </Box>
        <Box className="bg_register"></Box>
      </Box>
    </BaseLayout>
  );
}
