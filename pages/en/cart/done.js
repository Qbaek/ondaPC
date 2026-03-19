import styles from "../../../styles/Home.module.css";
import { BsCheckCircle, BsFillExclamationCircleFill } from "react-icons/bs";
import { Link, Box, Table, Tr, Td, Th, Text, Button } from "@chakra-ui/react";
import { GetCookie } from "../../../provider/common";
import React from "react";
import BaseLayout from "../../../components/base_layout_global";
import axios from "axios";
import { getTranslation } from "../../../components/common/translations";

var numeral = require("numeral");

export default class EstimateDone extends React.Component {
  static getInitialProps({ query }) {
    return { query };
  }
  constructor(props) {
    super(props);
    this.state = {
      query: props.query,
      currentPath: "",
      es_id: "",
      orderList: null,
      od_id: null,
      orderDate: null,
      orderItems: null,
      paymentAmount: null,
      inCommingDate: null,
      shippingCost: null,
      orderAmount: null,
      paymethod: "",
      lang: "en",
    };
  }

  async componentDidMount() {
    await this._getOrderList();
    const currentPath = window.location.pathname;
    const url = window.location.href;

    const getParamValue = (url, paramName) => {
      const regex = new RegExp(`[?&]${paramName}=([^&]*)`);
      const match = regex.exec(url);
      return match ? decodeURIComponent(match[1]) : null;
    };

    const es_id = getParamValue(url, "es_id");
    this.setState({
      currentPath,
      es_id,
    });
  }

  _getOrderList = async () => {
    try {
      const res = await axios.get(
        process.env.ONDA_API_URL +
          "/api/order/shoppingOrderOndaparts?od_id=" +
          this.state.query.od_id,
        {
          headers: {
            Authorization: await GetCookie("ondaPcToken"),
          },
        }
      );

      if (res.data.data && res.data.data.order) {
        // 날짜에서 T 뒷 글짜 싹 제거
        const dataString = res.data.data.order.inserted_at;
        const date = new Date(dataString);
        const insertedDate = date.toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        const upDateString = res.data.data.order.updated_at;
        const upDate = new Date(upDateString);
        const inCommingDate = upDate.toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        this.setState({
          orderList: res.data.data,
          od_id: res.data.data.order.s_od_id,
          currency: res.data.data.order.price_currency,
          orderDate: insertedDate.replace(/\./g, ""),
          orderItems: res.data.data.orderDetailCommentEng,
          paymentAmount: res.data.data.order.payment_amount,
          inCommingDate: inCommingDate.replace(/\./g, ""),
          shippingCost: res.data.data.order.shipping_cost,
          orderAmount: res.data.data.order.order_amount,
          paymethod: res.data.data.paymentMethod.pay_device,
        });
      } else {
        console.error("API 응답에 'order' 데이터가 없습니다.");
      }
    } catch (e) {
      console.log("error " + e);
    }
  };

  render() {
    return (
      <BaseLayout>
        {/* {this.state.currentPath === "/en/customer/quote/done" ? ( //영문판
     
        ) : (
          //한글판 */}
        <div className="base_container">
          <div className="cart_header"></div>
          <div className={styles.container}>
            <Box
              color="#000000"
              bg="#ffffff"
              mt="0.5"
              paddingTop={10}
              textAlign="center"
              display="block"
              marginLeft="auto"
              marginRight="auto"
            >
              <>
                <Box display="flex" justifyContent="center">
                  {/* <BsCheckCircle size="50" color="#2D2E49"></BsCheckCircle> */}
                  <div className="done_icon">
                    <i className="xi-cart-add"></i>
                  </div>
                </Box>
                <Text fontSize={22} fontWeight="500">
                  <span className={styles.textRed}>
                    {getTranslation(this.state.lang, "orderComplete")}
                  </span>
                </Text>
                <Text textAlign="center" color="#333" mt={1}>
                  <br />
                  {getTranslation(this.state.lang, "orderNoti2")}
                  <br />
                  {getTranslation(this.state.lang, "orderNoti3")}
                </Text>
                <div className="done_table">
                  {" "}
                  <table>
                    <colgroup>
                      <col width="15%" />
                      <col width="85%" />
                    </colgroup>
                    <tbody>
                      <tr>
                        <th>
                          {getTranslation(this.state.lang, "orderNumber")}
                        </th>
                        <td>{this.state.od_id}</td>
                      </tr>
                      <tr>
                        <th>{getTranslation(this.state.lang, "orderDate")}</th>
                        <td>{this.state.orderDate}</td>
                      </tr>
                      <tr>
                        <th>{getTranslation(this.state.lang, "orderParts")}</th>
                        <td>{this.state.orderItems}</td>
                      </tr>
                      <tr>
                        <th>{getTranslation(this.state.lang, "currency")}</th>
                        <td>{this.state.currency}</td>
                      </tr>
                      <tr>
                        <th>{getTranslation(this.state.lang, "orderTotal")}</th>
                        <td>
                          <strong>
                            {Number(this.state.paymentAmount).toLocaleString()}
                          </strong>
                        </td>
                      </tr>
                      <tr>
                        <th>
                          {getTranslation(
                            this.state.lang,
                            "orderPaymentMethod"
                          )}
                        </th>
                        <td>
                          <div className="done_table_pay">
                            <strong>
                            {this.state.paymethod === "Bank Transfer"
                                ? getTranslation(
                                    this.state.lang,
                                    "orderPaymethodTransfer"
                                  )
                                : this.state.paymethod === "Escrow"
                                ? getTranslation(
                                    this.state.lang,
                                    "orderPaymethodDirectBank"
                                  )
                                : this.state.paymethod === "Card"
                                ? getTranslation(
                                    this.state.lang,
                                    "orderPaymethodCard"
                                  )
                                : getTranslation(
                                  this.state.lang,
                                  "orderNetTerms"
                                )
                                }
                            </strong>
                          </div>
                        </td>
                      </tr>
                      {this.state.paymethod === "Bank Transfer" && (
                        <>
                          <tr>
                            <th>
                              {getTranslation(this.state.lang, "orderBank")}
                            </th>
                            <td>
                              {getTranslation(this.state.lang, "ordeBankName")}
                            </td>
                          </tr>
                          <tr>
                            <th>
                              {getTranslation(this.state.lang, "orderAccount")}
                            </th>
                            <td>
                              {getTranslation(
                                this.state.lang,
                                "orderAccountDetail"
                              )}
                            </td>
                          </tr>
                          <tr>
                            <th>
                              {getTranslation(
                                this.state.lang,
                                "orderAccountHolder"
                              )}
                            </th>
                            <td>
                              {getTranslation(
                                this.state.lang,
                                "orderAccountHolderName"
                              )}
                            </td>
                          </tr>
                        </>
                      )}
                    </tbody>
                  </table>
                </div>

                <Box bg="#ffffff" fontSize={15} className="done_complete_btn">
                  <Link
                    href={`/en/purchase/order_detail?es_id=${this.state.query.od_id}`}
                  >
                    <Button
                      variant="outline"
                      color="#2D2E49"
                      borderColor="#2D2E49"
                      width="60%"
                      borderRadius={3}
                    >
                      {getTranslation(this.state.lang, "orderMove")}
                    </Button>
                  </Link>
                </Box>
              </>
            </Box>
          </div>
        </div>
        {/* )} */}
      </BaseLayout>
    );
  }
}
