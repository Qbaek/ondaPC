import { Box, Flex, Text, Button, Heading } from "@chakra-ui/react";
import BaseLayout from "../../components/base_layout_checkoutprocess";
import CheckoutProgress from "../../components/checkout/checkoutprogress";
import Summary from "../../components/checkout/summary";
import CartSummary from "../../components/checkout/cartsummary";
import OrderSummary from "../../components/checkout/ordersummary";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { GetCookie } from "../../provider/common";
import { fetchInitialProgress, fetchInitialCartData } from "../../lib/checkout";

export default function OrderSummaryComponent({
  initialProgress,
  initialCartData,
}) {
  const router = useRouter();
  const axios = require("axios").default;
  const { lang } = router.query;
  // Define the steps for the checkout process
  const steps = [
    { label: "Cart", path: lang === "en" ? "/en/cart/view" : "/cart/view" },
    {
      label: "Shipping Address",
      path:
        lang === "en"
          ? "/checkout/shipping-address?lang=en"
          : "/checkout/shipping-address?lang=kr",
    },
    {
      label: "Shipping Method",
      path:
        lang === "en"
          ? "/checkout/shipping-method?lang=en"
          : "/checkout/shipping-method?lang=kr",
    },
    {
      label: "Payment Method",
      path:
        lang === "en"
          ? "/checkout/payment-method?lang=en"
          : "/checkout/payment-method?lang=kr",
    },
    {
      label: "Order Summary",
      path:
        lang === "en"
          ? "/checkout/order-summary?lang=en"
          : "/checkout/order-summary?lang=kr",
    },
  ];

  const BILLING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/billing-address`;
  const SHIPPING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-address`;
  const PROCESS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/process`;
  const CART_API_URL = `${process.env.ONDA_API_URL}/api/checkout/cart`;
  const SHIPPING_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-method`;
  const PAYMENT_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/payment-method`;
  // Cart 정보 조회 (초기값을 서버에서 받은 값으로 설정)
  const [cartLists, setCartLists] = useState(initialCartData.cartLists);
  const [cartTotalAmount, setCartTotalAmount] = useState(
    initialCartData.cartTotalAmount
  );
  const [cartTotalCount, setCartTotalCount] = useState(
    initialCartData.cartTotalCount
  );
  const [cartShippingAmount, setCartShippingAmount] = useState(
    initialCartData.shippingAmount
  );
  const [cartCurrency, setCartCurrency] = useState(initialCartData.currency);
  const [orderNumber, setOrderNumber] = useState(initialCartData.orderNumber);
  // 부가세 (tax)
  const [taxAmount, setTaxAmount] = useState(initialCartData.taxAmount);
  // shipping-method 값
  const [isSelected, setIsSelected] = useState("2");
  const [extraShippingInfo, setExtraShippingInfo] = useState({
    carrierName: "",
    accountNumber: "",
  });
  const [summaryData, setSummaryData] = useState([]);
  const [shippingOptions, setShippingOptions] = useState([]);

  const [paymentOptions, setPaymentOptions] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(""); // 선택된값

  //견적문의 하기
  const payment = async (paymentType, orderNumber) => {
    const url = process.env.ONDA_API_URL + "/api/inicis";
    const response = await axios.get(url, {
      params: {
        paymentType: paymentType,
        orderNumber: orderNumber,
        language: lang,
      },
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (response.data.status === 200) {
      const formData = response.data.data;
      // URL 파라미터 문자열 구성
      const params = new URLSearchParams(formData).toString();
      window.location.href = `/cart/detail?${params}`;
      // 페이지 이동 (팝업 아님)
      return;
    }
  };
  //계좌이체인 경우 바로 넘어가도록 할 것
  const transfer = async (orderNumber) => {
    const orderPatchSkipTransfer =
      process.env.ONDA_API_URL + "/api/order/shoppingCartOndaparts";
    const body = {
      order_number: orderNumber,
      currency: cartCurrency,
    };

    // // 실제 운영에다가 업데이트
    const res = await axios.patch(orderPatchSkipTransfer, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (res.data.status === 200) {
      if (lang === "en") {
        window.location.href = "/en/cart/done?od_id=" + res.data.data;
        return;
      } else {
        window.location.href = "/cart/done?od_id=" + res.data.data;
        return;
      }
    } else {
      alert(getTranslation(this.state.lang, "errorOrder"));
    }
  };

  const handleContinue = async () => {
    // 결제에 따라 Cart 이면 normal(카드결제), Escrow(에스크로)
    // 1번과 3번은 Bank Transfer
    // 2번과 4번은 Card
    if (selectedPayment === "5" || selectedPayment === "6") {
      await payment("escrow", orderNumber);
    }
    if (selectedPayment === "2" || selectedPayment === "4") {
      await payment("normal", orderNumber);
    }
    if (
      selectedPayment === "1" ||
      selectedPayment === "3" ||
      selectedPayment === "7" ||
      selectedPayment === "8"
    ) {
      await transfer(orderNumber);
    }
    // 1번과 3번인 경우에는 바로 결제 되도록 할 것(계좌이체)
    // 7번과 8번인 경우에는 바로 결제 되도록 할 것(신용거래)
    return;
  };
  const fetchBillingAddressSummary = async () => {
    try {
      const url = BILLING_API_URL;
      const response = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      const billing = response.data.billingAdressLists?.find(
        (addr) => addr.id === response.data.billingAddressKey
      );
      setSummaryData({
        ...response.data.summary,
        BillingAddress: billing,
      });
    } catch (error) {
      console.error("Failed to fetch billing summary:", error);
    }
  };
  const fetchShippingAddressSummary = async () => {
    try {
      const url = SHIPPING_API_URL;
      const response = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });
      const shipping = response.data.shippingAdressLists?.find(
        (addr) => addr.id === response.data.shippingAddressKey
      );
      setSummaryData((prev) => ({
        ...prev,
        ShippingAddress: shipping,
      }));
      return shipping;
    } catch (error) {
      console.error("Failed to fetch summary:", error);
    }
  };
  const fetchInitialShipping = async () => {
    const res = await axios.get(SHIPPING_METHOD_API_URL, {
      headers: {
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
      params: {
        language: lang,
      },
    });
    // 등록된 리스트 출력
    const shippingMethodLists = res.data.shippingLists;
    // 선택된게 있으면 꺼내온다.
    const selectedShippingMethod = res.data.selectedShippingList;

    // 기본 쉬핑 메서드 정보 저장
    setShippingOptions(shippingMethodLists);

    const {
      shippingMethodId,
      carrierName,
      accountNumber,
      cost,
      name,
      currency,
    } = selectedShippingMethod;

    setIsSelected(shippingMethodId);

    setExtraShippingInfo({
      carrierName: carrierName,
      accountNumber: accountNumber,
    });

    const title = formatShippingSummaryTitle(
      selectedShippingMethod,
      carrierName,
      accountNumber,
      currency,
      lang
    );
    await fetchShippingMethodSummary(title);
  };
  const fetchSummary = async () => {
    await fetchBillingAddressSummary();
    await fetchShippingAddressSummary();
    // Payment Option
    await fetchInitialShipping();
    await fetchPaymentSummary();
  };
  const formatShippingSummaryTitle = (
    option,
    carrierName = "",
    accountNumber = "",
    currency = "KRW", // 기본값 설정
    language
  ) => {
    // ✅ 금액 포맷
    const formattedCost =
      currency === "KRW"
        ? new Intl.NumberFormat("ko-KR").format(option.cost)
        : new Intl.NumberFormat("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }).format(option.cost);

    // ✅ 라벨 맵
    const labelMap = {
      cost: language === "kr" ? "배송비" : "Cost",
      method: language === "kr" ? "배송 방법" : "Shipment Method",
      courier: language === "kr" ? "택배사명" : "Courier Name",
      account: language === "kr" ? "계정번호" : "Courier Account Number",
    };

    return `${labelMap.cost}: ${option.currency} ${formattedCost} | ${labelMap.method}: ${option.name}`;
  };
  const fetchShippingMethodSummary = async (title) => {
    try {
      const shipiingMethod = title;

      setSummaryData((prev) => ({
        ...prev,
        ShippingMethod: shipiingMethod,
      }));
    } catch (error) {
      console.error("Failed to fetch billing summary:", error);
    }
  };

  const fetchPaymentSummary = async () => {
    try {
      const response = await axios.get(PAYMENT_METHOD_API_URL, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
        params: {
          language: lang,
        },
      });
      // 선택된 옵션 정보 추출
      const selectedOption = response.data.paymentMethods.find(
        (opt) =>
          opt.id.toString() === response.data.selectedPaymentMethod.toString()
      );

      setPaymentOptions(response.data.paymentMethods);
      setSelectedPayment(response.data.selectedPaymentMethod);
      setSummaryData((prev) => ({
        ...prev,
        PaymentMethod: selectedOption.name,
      }));
    } catch (error) {
      console.error("Failed to fetch billing summary:", error);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);
  return (
    <BaseLayout>
      <CheckoutProgress
        currentStep="Order Summary"
        completedSteps={initialProgress.completedSteps}
        steps={steps}
        language={lang}
      />

      <Flex
        mt={10}
        gap={24}
        align="flex-start"
        alignItems="stretch"
        px={6}
        py={6}
        maxWidth="1400px"
        margin="0 auto"
      >
        <Box flex={1}>
          <Heading fontSize="19px">
            {lang === "kr" ? "주문정보" : lang === "en" ? "Order Summary" : ""}
          </Heading>

          <Summary
            data={summaryData}
            steps={steps}
            actionMap={{
              ShippingAddress: "Navigate",
              ShippingMethod: "Navigate",
              PaymentMethod: "Navigate",
            }}
            language={lang}
          />
          <OrderSummary
            cartItems={cartLists}
            currency={cartCurrency}
            language={lang}
          />
        </Box>

        <Box w="300px" display="flex" flexDirection="column" ml={6} mt={14}>
          <CartSummary
            componentsCount={cartTotalCount}
            componentsPrice={cartTotalAmount}
            shippingCost={cartShippingAmount}
            isContinueDisabled={false}
            onContinue={handleContinue}
            currency={cartCurrency}
            language={lang}
            taxAmount={taxAmount}
            isFinal={true} // 결제전단계
          />
        </Box>
      </Flex>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const initialProgress = await fetchInitialProgress(token, "Order Summary");
  const initialCartData = await fetchInitialCartData(token);

  return {
    props: {
      initialProgress,
      initialCartData,
    },
  };
}
