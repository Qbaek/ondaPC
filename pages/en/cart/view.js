import {
  Box,
  Button,
  Checkbox,
  CheckboxGroup,
  Center,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Image,
  Text,
  Heading,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  Input,
} from "@chakra-ui/react";
import React from "react";
import BaseLayout from "../../../components/base_layout_global";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash } from "@fortawesome/free-solid-svg-icons";
import { GetCookie } from "../../../provider/common";
import axios from "axios";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";

const API_URL = process.env.PANDA_API_URL;
export default class CartView extends React.Component {
  constructor(props) {
    super(props);
    // countryOptions를 클래스 프로퍼티로 선언
    this.countryOptions = countryList().getData();

    // 기본 국가 설정
    const defaultCountry = this.countryOptions.find(
      (option) => option.label === "Korea, Republic of"
    );

    this.state = {
      cartList: [],
      allChecked: true,
      allIdxList: [],
      checkedIdxList: [],
      checkedCtIdList: [],
      deliveryCharge: 0,
      user: {},
      // countryValue를 state에 추가
      countryValue: defaultCountry,
      // 비회원인경우에는 true 회원인경우에는 false 이다.
      isGuest: true,

      // 현재 router 읽기 -> useRouter
      currentPath: "",
      // 주문금액
      orderAmount: 0,
      // 세금(부가세)
      taxAmount: 0,
      // 총 공급가액
      supplyAmount: 0,
      // 총 주문금액 부가세 포함
      paymentAmount: 0,
      // 통화
      currency: "",
      // 한글 영문
      lang: "en",
      isDataReady: false,
    };

    this.customStyles = {
      control: (provided) => ({
        ...provided,
        width: 280,
        border: "1px solid #333",
      }),
      option: (provided, state) => ({
        ...provided,
        color: state.isDisabled ? "gray" : "black",
        fontWeight: state.isDisabled ? "bold" : "normal",
      }),
    };
  }

  async componentDidMount() {
    // isGuest 가 비회원이면 true 이고 회원이면 false 이다.
    await this._isMember();
    await this._getCartList();
    await this._calculatePrice();

    const currentPath = window.location.pathname;

    this.setState({
      currentPath,
    });
  }

  _isMember = async () => {
    const res = await GetCookie("ondaPcToken");
  };
  // 견적 리스트 불러오기
  _getCartList = async () => {
    this.setState({ allIdxList: [] });

    // 토큰을 불러오는데 ondaPcToken 이 있으면 회원
    //기본 상품 정보 세팅
    const res = await axios.get(
      process.env.ONDA_API_URL + "/api/order/shoppingCartOndaparts",
      {
        headers: {
          Authorization: await GetCookie("ondaPcToken"),
        },
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    );

    this.setState({
      cartList: res.data.data,
      checkedCtIdList: res.data.ids,
      user: res.data.user,
      countryValue:
        this.state.isGuest === false
          ? {
              value: res.data.user.country_code,
              label: res.data.user.country_name,
            }
          : this.state.countryValue,
      currency:
        res.data.data.length === 0 ? "" : res.data.data[0].price_currency,
      isDataReady: true, // ✅ 여기에서 true로 설정
      taxAmount: res.data.tax_amount,
    });

    //전체 리스트 처리
    await res.data.data.forEach((element, index) => {
      this.setState({
        allIdxList: this.state.allIdxList.concat(index),
      });
    });
    this.setState({
      checkedIdxList: this.state.allIdxList,
    });
  };
  //장바구니 앞에 선택박스로 삭제
  //[TODO] 견적바구니 개수 올라가게 할 것
  _deleteCartSelect = async (checkedIdxList) => {
    if (checkedIdxList.length === 0) {
      alert(getTranslation(this.state.lang, "deleteCart"));
      return;
    }
    const body = [];
    for (const row of checkedIdxList) {
      body.push({
        s_ct_id: this.state.cartList[row].s_ct_id,
      });
    }

    if (
      confirm(getTranslation(this.state.lang, "deleteCartConfirm")) === true
    ) {
      // 해당 휴지통에 id 값을 읽는다.

      const res = await axios.delete(
        process.env.ONDA_API_URL + "/api/order/shoppingCartOndaparts",
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
          data: body, // body 데이터는 config 객체 안의 data 속성으로 전달
        }
      );
      if (res.data.status === 200) {
        location.reload();
        return;
      } else {
        alert(getTranslation(this.state.lang, "deleteCartError"));
        return;
      }
    }
    return;
  };
  //휴지통 눌렀을때 삭제
  //[TODO] 견적바구니 개수 올라가게 할 것
  _deleCartsUnit = async (list) => {
    const body = [];
    body.push({
      s_ct_id: list.s_ct_id,
    });

    if (
      confirm(getTranslation(this.state.lang, "deleteCartConfirm")) === true
    ) {
      // 해당 휴지통에 id 값을 읽는다.
      const res = await axios.delete(
        process.env.ONDA_API_URL + "/api/order/shoppingCartOndaparts",
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
          data: body, // body 데이터는 config 객체 안의 data 속성으로 전달
        }
      );
      if (res.data.status === 200) {
        location.reload();
      } else {
        alert(getTranslation(this.state.lang, "deleteCartError"));
      }
    }
    return;
  };
  //데이터 변경시에 바꿀것
  _handleUpdateData = async (id, columName, value) => {
    // id는 클릭된것에 id값 (내부 순서아님)
    // columnName 은 변경할 컬럼명
    // value는 실제 변경되는 값
    this.setState((prevState) => ({
      cartList: prevState.cartList.map((item) =>
        item.id === id ? { ...item, [columName]: value } : item
      ),
    }));
  };
  // 특수문자 및 소수점 제거 함수 (숫자만 남김)
  _sanitizePrice = (price) => {
    if (typeof price === "string") {
      const deleteCharacter = price.replace(/[^0-9]/g, ""); // 숫자 이외의 모든 문자 제거
      return deleteCharacter;
    }
    return price;
  };

  //견적문의하기 누르면 기존에 데이터를 저장하면서 완료 처리를 한다.
  _saveInputData = async (es_id) => {
    const quoteBody = [];

    for (const row of this.state.checkedIdxList) {
      quoteBody.push({
        id: this.state.cartList[row].id,
        target_qty: Number(this.state.cartList[row].target_qty),
        // 비어있는 경우에는 비어있는값으로 들어가고 입력하면 입력한값으로 들어간다
        target_price:
          this.state.cartList[row].target_price === null
            ? ""
            : Number(
                this._sanitizePrice(this.state.cartList[row].target_price)
              ),
        etc: this.state.cartList[row].etc,
        es_id: es_id,
      });
    }

    const res = await axios.post(
      process.env.ONDA_API_URL + "/api/marketplace/modifyQuoteLists",
      quoteBody,
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("token")),
        },
      }
    );
    return res;
  };
  //온다파츠 견적 문의하기
  _requestCombineBot = async () => {
    const quotationLists = [];

    for (const row of this.state.checkedIdxList) {
      quotationLists.push({
        id: this.state.cartList[row].id,
        es_id: null,
        partnumber: this.state.cartList[row].it_name,
        manufacturer: this.state.cartList[row].it_brand,
        it_maker: "-",
        qty: Number(this.state.cartList[row].target_qty),
        price:
          this.state.cartList[row].target_price === null
            ? null
            : Number(
                this._sanitizePrice(this.state.cartList[row].target_price)
              ),
        cost_price: null,
        quotation_price: null,
        stock: null,
      });
    }
    // member_id 와 guest_id 를 구분해서 넣는다.

    const body = {
      member_email: this.state.isGuest === false ? this.state.user.email : null, // 회원이메일
      guest_email: this.state.isGuest === true ? this.state.user.email : null, // 비회원이메일
      p_es_name: this.state.user.p_es_name,
      quotationLists: quotationLists,
    };

    const URL = process.env.ONDA_API_URL + "/api/quotation/onda";
    const result = await axios.post(URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("token")}`,
      },
    });
    return result;
  };

  //온다파츠 비회원 회원 정보 저장
  _submitGuestApplication = async () => {
    const body = {
      buyer_name: this.state.user.name,
      company_name: this.state.user.company_name,
      email: this.state.user.email,
      phone: this.state.user.phone,
      country_code: this.state.countryValue.value,
      country_name: this.state.countryValue.label,
    };
    const URL =
      process.env.ONDA_API_URL + "/api/partner/submitGuestApplication";
    const result = await axios.post(URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("token")}`,
      },
    });
    return result;
  };

  // 전화번호 문자, 특수문자 막기
  _checkPhoneNumber = async (e) => {
    const special = /[\s\{\}\[\]\/?.,;:|\)*~`!^\_+<>@\#$%&\\\=\(\'\"]/g;
    const character = /[a-z|ㄱ-ㅎ|ㅏ-ㅣ|가-힣]/g;
    const ele = e.target;

    if (this.state.currentPath === "/en/customer/quote/cart") {
      if (special.test(ele.value)) {
        ele.value = ele.value.replace(special, "");
        alert("Special characters are not allowed.");
        this._changeBlank();
      } else if (character.test(ele.value)) {
        ele.value = ele.value.replace(character, "");
        alert("Characters are not allowed.");
        this._changeBlank();
      }
      return;
    }

    if (this.state.currentPath === "/customer/quote/cart") {
      if (special.test(ele.value)) {
        ele.value = ele.value.replace(special, "");
        alert("특수문자는 입력할 수 없습니다.");
        this._changeBlank();
      } else if (character.test(ele.value)) {
        ele.value = ele.value.replace(character, "");
        alert("문자는 입력할 수 없습니다.");
        this._changeBlank();
      }
      return;
    }
  };

  // 전화번호 문자, 특수문자 입력 시, phone값 인위적으로 빈칸으로 만들기
  _changeBlank = async () => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user,
        phone: "",
      },
    }));
  };

  _handlePhoneNumber = (e) => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user, // 기존 user 객체의 모든 속성 복사
        phone: e.target.value,
      },
    }));
  };

  _handleEsName = (e) => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user, // 기존 user 객체의 모든 속성 복사
        p_es_name: e.target.value,
      },
    }));
  };

  _handleName = (e) => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user,
        name: e.target.value,
      },
    }));
  };
  _handleCompanyName = (e) => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user,
        company_name: e.target.value,
      },
    }));
  };

  _handleEmailChange = (e) => {
    this.setState((prevState) => ({
      user: {
        ...prevState.user, // 기존 user 객체의 모든 속성 복사
        email: e.target.value,
      },
    }));
  };

  // 체크박스가 변경되면 계산 로직 동작
  _calculatePrice = async () => {
    let orderAmount = 0;
    let deliveryPrice = 0;
    let paymentAmount = 0;
    let supplyAmount = 0;

    for (const row of this.state.checkedIdxList) {
      orderAmount += this.state.cartList[row].price_amount;
      deliveryPrice = 0;
    }

    supplyAmount = orderAmount + deliveryPrice;
    paymentAmount = orderAmount + deliveryPrice + this.state.taxAmount;

    this.setState({
      orderAmount: orderAmount,
      deliveryCharge: deliveryPrice,
      paymentAmount: paymentAmount,
      supplyAmount: supplyAmount,
    });
  };

  //견적문의 하기
  _checkOut = async (checkedIdxList) => {
    if (this.state.checkedIdxList.length === 0) {
      alert(getTranslation(this.state.lang, "notSelectedOrder"));
      return;
    }
    // 주문번호가 생성되었느냐?
    // 주문버호가 변경되었느냐? 그 차이이군
    //  기존 생성되었을때와 변경되었을때 어떻게 구분자를 찾지?
    // 주문번호 생성
    // 누르면 checkout 페이지로 가기전에 현재 currency 정보를 저장한다.
    const orderBody = {
      currency: this.state.currency,
      taxAmount: this.state.taxAmount,
      keyLists: [],
    };

    for (const row of checkedIdxList) {
      orderBody.keyLists.push({
        s_ct_id: this.state.cartList[row].s_ct_id,
        rply_id: this.state.cartList[row].q_rply_id,
        s_od_id: this.state.cartList[row].s_od_id, // 주문번호
      });
    }

    // 주문번호가 있으면 바로 이동하고 없으면 생성한다.
    const response = await axios.post(
      process.env.ONDA_API_URL + "/api/checkout/order",
      orderBody,
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    );
    if (response.data.status === 200) {
      const STEPS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/steps`;
      //
      const res = await axios.get(STEPS_API_URL, {
        headers: {
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });
      const steps = res.data;

      if (steps.shippingAddressTitle === null) {
        window.location.href = "/checkout/shipping-address?lang=en";
        return;
      }
      if (
        steps.shippingMethodTitle !== null &&
        steps.paymentMethodTitle !== null
      ) {
        window.location.href = "/checkout/order-summary?lang=en";
        return;
      }

      if (
        steps.shippingMethodTitle !== null &&
        steps.paymentMethodTitle === null
      ) {
        window.location.href = "/checkout/payment-method?lang=en";
        return;
      }
      if (
        steps.shippingMethodTitle === null &&
        steps.paymentMethodTitle === null
      ) {
        window.location.href = "/checkout/shipping-method?lang=en";
        return;
      }
      return;
    } else {
      alert(getTranslation(this.state.lang, "errorOrder"));
      return;
    }
  };
  //체크박스 전체 선택시
  // 체크박스 전체 선택
  _onChangeAll = async (e) => {
    if (e.target.checked === true) {
      await this.setState({ checkedIdxList: this.state.allIdxList });
    } else {
      await this.setState({ checkedIdxList: [] });
    }
    await this._calculatePrice();
  };
  //체크박스 선택시
  _onChangeEach = async (e, index) => {
    // 체크할 시 CheckList에 id값 넣기
    if (e.target.checked) {
      await this.setState({
        checkedIdxList: this.state.checkedIdxList.concat(index),
      });
      // 체크 해제할 시 CheckList에서 해당 id값이 `아닌` 값만 배열에 넣기
    } else {
      var array = [...this.state.checkedIdxList]; // make a separate copy of the array
      //array.splice(index, index);
      let filtered = array.filter((element) => element !== index);
      await this.setState({ checkedIdxList: filtered });
    }
    await this._calculatePrice();
  };
  // 새로 추가할 메서드
  // 핸들러 메서드
  _changeCountryHandler = (selectedOption) => {
    this.setState({
      countryValue: selectedOption,
    });
  };
  render() {
    if (!this.state.isDataReady) {
      return <Text textAlign="center">Loading...</Text>;
    }
    return (
      <BaseLayout>
        <Box className="base_container">
          <div className="cart_header"></div>
          <div className="cart_table">
            <Box>
              <CheckboxGroup defaultValue={this.state.checkedIdxList}>
                <Heading fontSize="19px" mb="2rem">
                  Shopping Cart
                </Heading>
                <Table
                  variant="simple"
                  borderTop="1px"
                  borderColor="#555"
                  className="cart-pc-box"
                >
                  <colgroup>
                    <col style={{ width: "4%" }} />
                    <col style={{ width: "25%" }} />
                    <col style={{ width: "16.25%" }} />
                    <col style={{ width: "16.25%" }} />
                    <col style={{ width: "16.25%" }} />
                    <col style={{ width: "16.25%" }} />
                    <col style={{ width: "5%" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>{getTranslation(this.state.lang, "no")}</th>
                      <th>{getTranslation(this.state.lang, "partnumber")}</th>
                      <th>{getTranslation(this.state.lang, "quantity")}</th>
                      <th>{getTranslation(this.state.lang, "requestPrice")}</th>
                      <th>{getTranslation(this.state.lang, "totalPrice")}</th>
                      <th>{getTranslation(this.state.lang, "currency")}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {this.state.cartList.length > 0 ? (
                      this.state.cartList.map((row, i) => (
                        <tr>
                          <td>{i + 1}</td>
                          <td className="cart_table_name">
                            <em>[{row.manufacturer}]</em>
                            <b>{row.partnumber}</b>
                          </td>
                          <td className="cart_table_price_unit">
                            <em>{Number(row.qty).toLocaleString()}</em>
                            <p></p>
                          </td>
                          <td
                            className="cart_table_price_unit"
                            textAlign={"center"}
                          >
                            <em>{Number(row.price_krw).toLocaleString()}</em>
                          </td>
                          <td
                            className="cart_table_price_total"
                            textAlign="center"
                          >
                            <em>{Number(row.price_amount).toLocaleString()}</em>
                          </td>
                          <td
                            className="cart_table_price_total"
                            textAlign="center"
                          >
                            <em>{row.price_currency}</em>
                          </td>
                          <td className="cart_item_delete_btn">
                            <FontAwesomeIcon
                              className="cart-trash"
                              icon={faTrash}
                              color="#999"
                              onClick={() => this._deleCartsUnit(row)}
                            />
                          </td>
                        </tr>
                      ))
                    ) : (
                      <Tr>
                        <Td
                          className="cart-mobile-cart-none"
                          colSpan="7"
                          textAlign={"center"}
                        >
                          {getTranslation(this.state.lang, "shoppingCartEmpty")}
                        </Td>
                      </Tr>
                    )}
                  </tbody>
                </Table>
              </CheckboxGroup>
            </Box>
          </div>
          <div className="quote_table_m">
            {this.state.cartList.length > 0 ? (
              this.state.cartList.map((row, i) => (
                <div className="quote_li">
                  <div className="quote_li_tp">
                    <div className="quote_li_chk">
                      <Checkbox
                        id={row.id}
                        name="cart_checked"
                        borderColor="#C4C4C4"
                        defaultChecked={true}
                        onChange={(event) => this._onChangeEach(event, i)}
                        isChecked={
                          this.state.checkedIdxList.includes(i) ? true : false
                        }
                      ></Checkbox>
                    </div>
                    <div className="quote_li_del">
                      {" "}
                      <FontAwesomeIcon
                        className="cart-trash"
                        icon={faTrash}
                        color="#999"
                        onClick={() => this._deleCartsUnit(row)}
                      />
                    </div>
                  </div>
                  <div className="quote_li_title">
                    <p>[{row.manufacturer}]</p>
                    <strong>{row.partnumber}</strong>
                  </div>
                  <div className="quote_li_stock">
                    <span>
                      {" "}
                      {getTranslation(this.state.lang, "requestPrice")}
                    </span>
                    <p> {Number(row.price_krw).toLocaleString()}개</p>
                  </div>
                  <div className="quote_li_cnt">
                    <span> {getTranslation(this.state.lang, "quantity")}</span>
                    <strong>{Number(row.qty).toLocaleString()}</strong>
                  </div>
                  <div className="quote_li_price">
                    <span>
                      {" "}
                      {getTranslation(this.state.lang, "totalPrice")}
                    </span>
                    <strong>
                      {getTranslation(this.state.lang, "RFQCartWon")}
                      {Number(row.price_amount).toLocaleString()}
                    </strong>
                  </div>
                </div>
              ))
            ) : (
              <div>
                <div
                  className="cart-mobile-cart-none"
                  colSpan="7"
                  textAlign={"center"}
                >
                  {getTranslation(this.state.lang, "RFQCartNoData")}
                </div>
              </div>
            )}
          </div>{" "}
          <div className="cart_delete_btns">
            <div>
              <button
                onClick={() =>
                  this._deleteCartSelect(this.state.checkedIdxList)
                }
              >
                Delete All
              </button>
            </div>
          </div>
          {this.state.taxAmount > 0 ? (
            <div className="cart_sum">
              <div className="cart_sum_cnt">
                <div className="cart_sum_item">
                  {/* 한국이 아닌 경우 미노출 한국이 아닌 경우는 부가세가 0  */}
                  <div className="cart_sum_have_tax">
                    <p>
                      <span>
                        {getTranslation(this.state.lang, "totalPrice")}
                      </span>
                      <strong>
                        {/* 공급가액  */}
                        {Number(this.state.supplyAmount).toLocaleString()}
                      </strong>
                      <span className="plus">+</span>
                    </p>
                    <p>
                      <span>{getTranslation(this.state.lang, "tax")}</span>
                      <strong>
                        {/* 부가세  */}
                        {Number(this.state.taxAmount).toLocaleString()}
                      </strong>
                      <span className="result">=</span>
                    </p>

                    <p>
                      {" "}
                      <span>
                        {getTranslation(this.state.lang, "paymentAmount")}{" "}
                        {this.state.currency}
                      </span>
                      <strong>
                        {/* 결제예정 금액  */}
                        {Number(this.state.paymentAmount).toLocaleString()}
                      </strong>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="cart_sum">
              <div className="cart_sum_cnt">
                <div className="cart_sum_item">
                  <div className="cart_sum_no_tax">
                    {" "}
                    <span>
                      {getTranslation(this.state.lang, "paymentAmount")}
                    </span>
                    <strong>{this.state.currency} </strong>
                    <>
                      <p>
                        <strong>
                          {/* 결제예정 금액  */}
                          {Number(this.state.paymentAmount).toLocaleString()}
                        </strong>
                      </p>
                    </>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="cart_pay_btns">
            <button onClick={() => this._checkOut(this.state.checkedIdxList)}>
              {getTranslation(this.state.lang, "order")}
            </button>
          </div>
        </Box>
      </BaseLayout>
    );
  }
}
