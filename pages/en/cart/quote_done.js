import styles from "../../../styles/Home.module.css";
import { BsCheckCircle, BsFillExclamationCircleFill } from "react-icons/bs";
import { Link, Box, Table, Tr, Td, Th, Text, Button } from "@chakra-ui/react";
import { GetCookie } from "../../../provider/common";
import React from "react";
import BaseLayout from "../../../components/base_layout_global";
import axios from "axios";
import { getTranslation } from "../../../components/common/translations";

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
      es_id: null,
      orderDate: null,
      orderItems: null,
      paymentAmount: null,
      inCommingDate: null,
      shippingCost: null,
      orderAmount: null,
      lang: "en",
    };
  }

  async componentDidMount() {
    await this._getQuotationLists();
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

  _getQuotationLists = async () => {
    try {
      const res = await axios.get(
        process.env.ONDA_API_URL +
          "/api/quotation/completed-inquiries/ondaparts?es_id=" +
          this.state.query.es_id,
        {
          headers: {
            Authorization: await GetCookie("ondaPcToken"),
          },
        }
      );

      if (res.data.data && res.data.data.quotation) {
        // 날짜에서 T 뒷 글짜 싹 제거
        const dataString = res.data.data.quotation.reg_date;
        const date = new Date(dataString);
        const insertedDate = date.toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        const upDateString = res.data.data.quotation.updated_at;
        const upDate = new Date(upDateString);
        const inCommingDate = upDate.toLocaleDateString("ko-KR", {
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        });

        this.setState({
          orderList: res.data.data,
          es_id: res.data.data.quotation.p_es_id,
          orderDate: insertedDate.replace(/\./g, ""),
          orderItems: res.data.data.quotationDetailCommentEng,
          paymentAmount: res.data.data.quotation.payment_amount,
          inCommingDate: inCommingDate.replace(/\./g, ""),
          shippingCost: res.data.data.quotation.shipping_cost,
          orderAmount: res.data.data.quotation.order_amount,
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
        <div className="base_container">
          <div className="quote_cart_header">
            <ul>
              <li>{getTranslation(this.state.lang, "RFQCart")}</li>
              <li className="quote_complete_now">
                {getTranslation(this.state.lang, "Complete")}
              </li>
            </ul>
          </div>
          <div className={styles.container}>
            <Box
              color="#000000"
              bg="#ffffff"
              mt="0.5"
              textAlign="center"
              display="block"
              marginLeft="auto"
              marginRight="auto"
            >
              <>
                <Box display="flex" justifyContent="center">
                  {/* <BsCheckCircle size="50" color="#2D2E49"></BsCheckCircle> */}
                  <div className="quote_done_icon">
                    <i className="xi-basket"></i>
                  </div>
                </Box>
                <Text fontSize={22} fontWeight="500">
                  <span className={styles.textRed}>
                    {getTranslation(this.state.lang, "RFQCartCompleteComment")}
                  </span>
                </Text>
                <Text textAlign="center" color="#333" mt={1}>
                  <br />
                  {getTranslation(this.state.lang, "RFQCartNoti12Hours")}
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
                        <th>{getTranslation(this.state.lang, "numberRfq")}</th>
                        <td>{this.state.es_id}</td>
                      </tr>
                      <tr>
                        <th>
                          {getTranslation(this.state.lang, "RFQCartDate")}
                        </th>
                        <td>{this.state.orderDate}</td>
                      </tr>
                      <tr>
                        <th>
                          {getTranslation(
                            this.state.lang,
                            "originalPartnumber"
                          )}
                        </th>
                        <td>{this.state.orderItems}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <Box
                  bg="#ffffff"
                  fontSize={15}
                  className="done_complete_btn quote_done"
                >
                  <Link href={`/en/purchase/detail?es_id=${this.state.es_id}`}>
                    <Button
                      variant="outline"
                      color="#2D2E49"
                      borderColor="#000000"
                      width="60%"
                      borderRadius={3}
                    >
                      {getTranslation(this.state.lang, "RFQCartList")}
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
