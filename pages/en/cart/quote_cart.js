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
import { getTranslation } from "../../../components/common/translations";
import ProgressModal from "../../../components/common/ProgressModal";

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
      // countryValue를 state에 추가
      countryValue: defaultCountry,
      // 비회원인경우에는 true 회원인경우에는 false 이다.
      isGuest: true,

      // 현재 router 읽기 -> useRouter
      currentPath: "",
      // 주문금액
      orderAmount: 0,
      // 결제금액
      paymentAmount: 0,
      // 영문
      lang: "en",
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
  // 모달 열기
  _openProgressModal = () => {
    this.setState({ isProgressOpen: true });
    this.setState({ progressValue: 0 });
  };

  // 모달 닫기
  _closeProgressModal = () => {
    this.setState({ isProgressOpen: false });
    this.setState({ progressValue: 100 });
  };

  // 프로그레스 값 갱신
  _setProgressValue = (value) => {
    this.setState({ progressValue: value });
  };
  _isMember = async () => {
    const res = await GetCookie("ondaPcToken");
  };
  // 견적 리스트 불러오기
  _getCartList = async () => {
    this.setState({ allIdxList: [] });

    // 토큰을 불러오는데 ondaPcToken 이 있으면 회원
    //기본 상품 정보 세팅
    const res = await axios.get(
      process.env.ONDA_API_URL + "/api/quotebasket/buyer/ondaparts",
      {
        headers: {
          Authorization: await GetCookie("ondaPcToken"),
        },
      }
    );
    this.setState({
      cartList: res.data.data,
      checkedCtIdList: res.data.ids,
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
        id: this.state.cartList[row].id,
      });
    }

    if (
      confirm(getTranslation(this.state.lang, "deleteCartConfirm")) === true
    ) {
      // 해당 휴지통에 id 값을 읽는다.

      const res = await axios.delete(
        process.env.ONDA_API_URL + "/api/quotebasket/ondaparts",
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
  _saveCartSelect = async (checkedIdxList) => {
    if (checkedIdxList.length === 0) {
      alert(getTranslation(this.state.lang, "RFQCartSave"));
      return;
    }
    const body = [];
    for (const row of checkedIdxList) {
      body.push({
        quoteKey: this.state.cartList[row].id,
        qty: Number(this.state.cartList[row].target_qty),
        price:
          this.state.cartList[row].target_price === null
            ? null
            : Number(
                this._sanitizePrice(this.state.cartList[row].target_price)
              ),
      });
    }
    if (confirm(getTranslation(this.state.lang, "RFQCartSaveCheck")) === true) {
      // 해당 휴지통에 id 값을 읽는다.
      const res = await axios.put(
        process.env.ONDA_API_URL + "/api/quotebasket/ondaparts",
        body,
        {
          headers: {
            Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
          },
        }
      );
      if (res.data.status === 200) {
        // location.reload();
        return;
      } else {
        alert(getTranslation(this.state.lang, "RFQCartSaveError"));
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
      id: list,
    });

    if (
      confirm(getTranslation(this.state.lang, "deleteCartConfirm")) === true
    ) {
      // 해당 휴지통에 id 값을 읽는다.
      const res = await axios.delete(
        process.env.ONDA_API_URL + "/api/quotebasket/ondaparts",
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
      // 숫자와 소수점만 허용하고 다른 모든 문자 제거
      const deleteCharacter = price.replace(/[^0-9.]/g, "");

      // 소수점이 여러 개 있을 경우 첫 번째 소수점만 유지
      const parts = deleteCharacter.split(".");
      if (parts.length > 2) {
        return parts[0] + "." + parts.slice(1).join("");
      }

      return deleteCharacter;
    }
    return price;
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
    const body = {
      quotationLists: quotationLists,
    };

    const URL =
      process.env.ONDA_API_URL + "/api/quotation/buyer/onda/ondaparts";
    const result = await axios.post(URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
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
    for (const row of this.state.checkedIdxList) {
      orderAmount += this.state.cartList[row].price_amount;
      deliveryPrice = 3000;
    }

    paymentAmount = orderAmount + deliveryPrice;

    this.setState({
      orderAmount: orderAmount,
      deliveryCharge: deliveryPrice,
      paymentAmount: paymentAmount,
    });
  };

  //견적문의 하기
  _checkOut = async (checkedIdxList) => {
    if (this.state.checkedIdxList.length === 0) {
      alert(getTranslation(this.state.lang, "RFQCartSelect"));
      return;
    }
    this._openProgressModal(); // 모달 열기
    // 해당 휴지통에 id 값을 읽는다.
    const res = await this._requestCombineBot();
    // 2. Progress 증가 시작
    const interval = setInterval(() => {
      this.setState((prevState) => {
        const newValue = prevState.progressValue + 5;
        if (newValue >= 100) {
          clearInterval(interval);
          return { progressValue: 100 };
        }
        return { progressValue: newValue };
      });
    }, 100);
    await new Promise((res) => setTimeout(res, 2000)); // 2초 대기
    if (res.data.status === 200) {
      this._closeProgressModal(); // 모달 닫기
      window.location.href = "/en/cart/quote_done?es_id=" + res.data.es_id;
      return;
    } else {
      this._closeProgressModal(); //
      alert(getTranslation(this.state.lang, "RFQCartError"));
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
    return (
      <BaseLayout>
        <Box className="base_container">
          <div className="quote_cart_header">
            <ul>
              <li className="quote_now">
                {getTranslation(this.state.lang, "RFQCart")}
              </li>
              <li>{getTranslation(this.state.lang, "Complete")}</li>
            </ul>
          </div>
          <div className="quote_cart_ex">
            <p>{getTranslation(this.state.lang, "RFQCartAnnouncement")}</p>
          </div>
          <div className="quote_table">
            <Box>
              <CheckboxGroup defaultValue={this.state.checkedIdxList}>
                <Table
                  variant="simple"
                  borderTop="1px"
                  borderColor="#555"
                  className="cart-pc-box"
                >
                  <colgroup>
                    <col style={{ width: "1%" }} />
                    <col style={{ width: "4%" }} />
                    <col style={{ width: "30%" }} />
                    <col style={{ width: "13.3333%" }} />
                    <col style={{ width: "13.3333%" }} />
                    <col style={{ width: "13.3333%" }} />
                    <col style={{ width: "5%" }} />
                  </colgroup>
                  <thead>
                    <tr>
                      <th>
                        <Checkbox
                          className="cart-checkbox"
                          onChange={(event) => {
                            this._onChangeAll(event);
                          }}
                          defaultChecked={true}
                          isChecked={
                            this.state.checkedIdxList.length ===
                            this.state.allIdxList.length
                              ? true
                              : false
                          }
                        />
                      </th>
                      <th>{getTranslation(this.state.lang, "no")}</th>
                      <th>{getTranslation(this.state.lang, "partnumber")}</th>
                      <th>
                        {getTranslation(this.state.lang, "makretplaceStock")}
                      </th>
                      <th>
                        {" "}
                        {getTranslation(this.state.lang, "RFQCartQuantity")}
                      </th>
                      <th>{getTranslation(this.state.lang, "targetPrice")}</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {this.state.cartList.length > 0 ? (
                      this.state.cartList.map((row, i) => (
                        <tr>
                          <td>
                            <Checkbox
                              id={row.id}
                              name="cart_checked"
                              borderColor="#C4C4C4"
                              defaultChecked={true}
                              onChange={(event) => this._onChangeEach(event, i)}
                              isChecked={
                                this.state.checkedIdxList.includes(i)
                                  ? true
                                  : false
                              }
                            ></Checkbox>
                          </td>
                          <td>{i + 1}</td>
                          <td className="quote_goods_info">
                            <div>
                              <p>
                                [{row.it_brand}]
                                <br />
                                {row.it_name}
                              </p>
                            </div>
                          </td>
                          <td textAlign={"center"}>
                            {Number(row.qty).toLocaleString()}
                          </td>
                          <td>
                            {/* row.qty 가 0이면 1개씩 올라가도록 하고 1개 이상이면 API 에 주어진대로 들어간다 */}
                            <Box>
                              {row.qty === 0 ? (
                                <NumberInput
                                  className="quote_goods_number_input"
                                  id={row.id}
                                  defaultValue={1}
                                  min={1}
                                  onChange={(val) =>
                                    this._handleUpdateData(
                                      row.id,
                                      "target_qty",
                                      val
                                    )
                                  }
                                  value={row.target_qty.toLocaleString()}
                                >
                                  <NumberInputField />
                                  <NumberInputStepper>
                                    <NumberIncrementStepper />
                                    <NumberDecrementStepper />
                                  </NumberInputStepper>
                                </NumberInput>
                              ) : (
                                <NumberInput
                                  className="quote_goods_number_input"
                                  id={row.id}
                                  defaultValue={row.target_qty}
                                  min={row.it_buy_min_qty}
                                  max={row.qty}
                                  step={row.it_buy_max_qty}
                                  onChange={(val) =>
                                    this._handleUpdateData(
                                      row.id,
                                      "target_qty",
                                      val
                                    )
                                  }
                                  value={row.target_qty.toLocaleString()}
                                >
                                  <NumberInputField />
                                  <NumberInputStepper>
                                    <NumberIncrementStepper />
                                    <NumberDecrementStepper />
                                  </NumberInputStepper>
                                </NumberInput>
                              )}
                            </Box>
                          </td>
                          <td textAlign="center" p="0.25rem !important">
                            {getTranslation(this.state.lang, "RFQCartWon")}{" "}
                            <input
                              style={{
                                border: "1px solid #333",
                                borderRadius: "5px",
                                height: "30px",
                                width: "120px",
                                textAlign: "right",
                              }}
                              onChange={(event) =>
                                this._handleUpdateData(
                                  row.id,
                                  "target_price",
                                  event.target.value
                                )
                              }
                              value={
                                row.target_price === null
                                  ? ""
                                  : row.target_price.toLocaleString()
                              }
                            />
                          </td>
                          <td>
                            <FontAwesomeIcon
                              className="cart-trash"
                              icon={faTrash}
                              color="#999"
                              onClick={() => this._deleCartsUnit(row.id)}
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
                          {getTranslation(this.state.lang, "RFQCartNoData")}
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
                        onClick={() => this._deleCartsUnit(row.id)}
                      />
                    </div>
                  </div>
                  <div className="quote_li_title">
                    <p>[{row.it_brand}]</p>
                    <strong>{row.it_name}</strong>
                  </div>
                  <div className="quote_li_stock">
                    <span>
                      {" "}
                      {getTranslation(this.state.lang, "makretplaceStock")}
                    </span>
                    <p> {Number(row.qty).toLocaleString()}</p>
                  </div>
                  <div className="quote_li_cnt">
                    <span>
                      {" "}
                      {getTranslation(this.state.lang, "RFQCartQuantity")}
                    </span>
                    <Box>
                      {row.qty === 0 ? (
                        <NumberInput
                          id={row.id}
                          defaultValue={1}
                          min={1}
                          onChange={(val) =>
                            this._handleUpdateData(row.id, "target_qty", val)
                          }
                          value={row.target_qty.toLocaleString()}
                        >
                          <NumberInputField />
                          <NumberInputStepper>
                            <NumberIncrementStepper />
                            <NumberDecrementStepper />
                          </NumberInputStepper>
                        </NumberInput>
                      ) : (
                        <NumberInput
                          id={row.id}
                          defaultValue={row.target_qty}
                          min={row.it_buy_min_qty}
                          max={row.qty}
                          step={row.it_buy_max_qty}
                          onChange={(val) =>
                            this._handleUpdateData(row.id, "target_qty", val)
                          }
                          value={row.target_qty.toLocaleString()}
                        >
                          <NumberInputField />
                          <NumberInputStepper>
                            <NumberIncrementStepper />
                            <NumberDecrementStepper />
                          </NumberInputStepper>
                        </NumberInput>
                      )}
                    </Box>
                  </div>
                  <div className="quote_li_price">
                    <span>
                      {" "}
                      {getTranslation(this.state.lang, "targetPrice")}
                    </span>
                    <div>
                      {getTranslation(this.state.lang, "RFQCartWon")}
                      <input
                        style={{
                          marginLeft: "10px",
                        }}
                        onChange={(event) =>
                          this._handleUpdateData(
                            row.id,
                            "target_price",
                            event.target.value
                          )
                        }
                        value={
                          row.target_price === null
                            ? ""
                            : row.target_price.toLocaleString()
                        }
                      />{" "}
                    </div>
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
          </div>
          <div className="quote_btns">
            <div>
              <button
                onClick={() =>
                  this._deleteCartSelect(this.state.checkedIdxList)
                }
              >
                {getTranslation(this.state.lang, "inventoryDelete")}
              </button>
              <button
                onClick={() => this._saveCartSelect(this.state.checkedIdxList)}
              >
                {getTranslation(this.state.lang, "RFQCartSave")}
              </button>
            </div>
          </div>
          <div className="quote_submit_btns">
            <button onClick={() => this._checkOut()}>
              {getTranslation(this.state.lang, "submitRfq")}
            </button>
          </div>
        </Box>
        <ProgressModal
          isOpen={this.state.isProgressOpen}
          onClose={() => setProgressOpen(false)}
          progressValue={this.state.progressValue}
          message="Processing..."
        />
      </BaseLayout>
    );
  }
}
