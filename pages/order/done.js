import styles from "../../styles/Home.module.css";
import { BsCheckCircle, BsFillExclamationCircleFill } from "react-icons/bs";
import {
  Link,
  Box,
  Table,
  Tbody,
  Tr,
  Td,
  Th,
  Text,
  Button,
  Center,
  Input,
  ThemeProvider,
} from "@chakra-ui/react";
import React from "react";
import BaseLayout from "../../components/base_layout";
import {
  AlertLocationReplace,
  LocationReplace,
  escapeHtml,
} from "../../provider/common";
import { GetOrderData } from "../../provider/order";

var numeral = require("numeral");

export default class OrderDone extends React.Component {
  static getInitialProps({ query }) {
    return { query };
  }
  constructor(props) {
    super(props);
    this.state = {
      status: props.query.status,
      payment_data: [],
      od_id: 0,
      price: 0,
      paymethod: "신용카드",
      od_bank_account: [],
      msg: props.query.msg,
      code: props.query.code,
      od_misu: 0,
    };
    //정상 페이지 접근 여부 체크
    if (!props.query.status) {
      AlertLocationReplace("잘못된 페이지 접근입니다.");
    } else {
      this._getOrderData(props.query.od_id);
    }
  }

  async _getOrderData(od_id) {
    const data = await GetOrderData(od_id);
    await this.setState({ payment_data: data });
    await this.setState({ price: data.od_receipt_price });
    await this.setState({ od_misu: Number(data.od_misu) });
    if (
      data.od_settle_case === "가상계좌" ||
      data.od_settle_case === "무통장입금"
    ) {
      this.setState({ od_bank_account: JSON.parse(data.od_bank_account) });
      await this.setState({ od_misu: Number(data.od_misu) });
    }
  }

  render() {
    return (
      <BaseLayout>
        <div className={styles.container}>
          <Center marginTop="15px" w="1000px" color="white">
            <img
              src="/images/pc_order_03.jpg"
              alt="결제완료"
              width="1000px"
              height="none"
            ></img>
          </Center>
          <Box
            color="#000000"
            bg="#ffffff"
            mt="0.5"
            paddingTop={10}
            textAlign="center"
            display="block"
            marginLeft="auto"
            marginRight="auto"
            w="500px"
          >
            {Number(this.state.status) === 1 ? (
              <>
                <Box display="flex" justifyContent="center">
                  <BsCheckCircle size="50" color="#EE3842"></BsCheckCircle>
                </Box>
                <Text fontSize={22} fontWeight="500" mt={5}>
                  <span className={styles.textRed}>
                    주문이 정상적으로
                    <br /> 완료
                  </span>
                  되었습니다.
                </Text>
                <Table
                  variant="unstyled"
                  mt={10}
                  fontSize={15}
                  color="##333333"
                >
                  <Tr>
                    <Th
                      padding="0.5"
                      width="30%"
                      color="#8E8E8E"
                      verticalAlign="top"
                    >
                      주문번호
                    </Th>
                    <Td padding="0.5" fontWeight="700">
                      {this.state.payment_data.od_id}
                    </Td>
                  </Tr>
                  <Tr>
                    <Th padding="0.5" color="#8E8E8E" verticalAlign="top">
                      결제수단
                    </Th>
                    {this.state.payment_data.od_settle_case === "무통장입금" ||
                    this.state.payment_data.od_settle_case === "가상계좌" ? (
                      <>
                        <Td padding="0.5">
                          <Text>무통장입금</Text>
                          <Text paddingTop="7">
                            은행명 :{" "}
                            <span className="bold f20">
                              {this.state.od_bank_account.bank_name}
                            </span>
                          </Text>
                          <Text>
                            계좌번호 :{" "}
                            <span className="bold f20">
                              {this.state.od_bank_account.account}
                            </span>
                          </Text>
                          <Text>
                            예금주 : {this.state.od_bank_account.holder}
                          </Text>
                          <Text className="bank_info">
                            입금 기한 : {this.state.od_bank_account.time}
                          </Text>
                          <Text className="explain_txt" mt={3}>
                            (금액이 동일해야 입금이 가능합니다.)
                          </Text>
                          <Text className="explain_txt">
                            (입금 기한내에만 입금이 가능합니다.)
                          </Text>
                        </Td>
                      </>
                    ) : (
                      <>
                        <Td padding="0.5">
                          {this.state.payment_data.od_settle_case}
                        </Td>
                      </>
                    )}
                  </Tr>
                  <Tr>
                    <Th
                      paddingLeft="0.5"
                      paddingBottom="0.5"
                      paddingTop={7}
                      color="#8E8E8E"
                      verticalAlign="top"
                    >
                      결제금액(예정)
                    </Th>
                    <Td
                      paddingLeft="0.5"
                      paddingBottom="0.5"
                      paddingTop={7}
                      fontWeight="700"
                      className="ppoint-text f24"
                    >
                      {numeral(
                        Number(this.state.price) + Number(this.state.od_misu)
                      ).format("0,0")}
                    </Td>
                  </Tr>
                </Table>
                <Box
                  bg="#ffffff"
                  fontSize={15}
                  paddingTop={10}
                  paddingBottom={20}
                >
                  <Text textAlign="center" color="#555555" mb={5}>
                    주문내역 및 배송에 관한 <br />
                    안내는 배송 조회를 통하여 확인 가능합니다.
                  </Text>
                  <Link href="/mypage/orders">
                    <Button
                      variant="outline"
                      color="#EE3842"
                      borderColor="#EE3842"
                      width="100%"
                      borderRadius={3}
                      w="200px"
                    >
                      주문조회 바로가기
                    </Button>
                  </Link>
                </Box>
              </>
            ) : (
              <>
                <Box display="flex" justifyContent="center">
                  <BsFillExclamationCircleFill
                    size="50"
                    color="#EE3842"
                  ></BsFillExclamationCircleFill>
                </Box>
                <Text fontSize={22} fontWeight="500" mt={5}>
                  <span className={styles.textRed}>결제 </span>
                  실패
                </Text>
                <Text mt={5}>사유: {this.state.msg}</Text>
                <Text>에러코드: {this.state.code}</Text>
                <Box padding="5"></Box>
                <Link href="/cart/view">
                  <Button
                    variant="outline"
                    color="#EE3842"
                    borderColor="#EE3842"
                    width="100%"
                    borderRadius={3}
                  >
                    장바구니 바로가기
                  </Button>
                </Link>
              </>
            )}
          </Box>
        </div>
      </BaseLayout>
    );
  }
}
