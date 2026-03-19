import { Box, Flex, Text, Button, Heading } from "@chakra-ui/react";
import BaseLayout from "../../components/base_layout_checkoutprocess";
import CheckoutProgress from "../../components/checkout/checkoutprogress";
import Summary from "../../components/checkout/summary";
import CartSummary from "../../components/checkout/cartsummary";
import PaymentMethod from "../../components/checkout/paymentmethod";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { GetCookie } from "../../provider/common";
import { fetchInitialProgress, fetchInitialCartData } from "../../lib/checkout";

export default function PaymentMethodTitle({
  initialProgress,
  initialCartData,
}) {
  const router = useRouter();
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
  const axios = require("axios").default;

  const BILLING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/billing-address`;
  const SHIPPING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-address`;
  const PROCESS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/process`;
  const CART_API_URL = `${process.env.ONDA_API_URL}/api/checkout/cart`;
  const SHIPPING_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-method`;
  const PAYMENT_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/payment-method`;
  const STEPS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/steps`;
  // Cart 정보 조회 (초기값을 서버에서 받은 값으로 설정)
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
  // payment-method 값
  const [paymentOptions, setPaymentOptions] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(""); // 선택된값
  const [completedSteps, setCompletedSteps] = useState([]);

  const handleContinue = async () => {
    //  // 선택된 옵션 정보 추출
    const selectedOption = paymentOptions.find(
      (opt) => opt.id.toString() === selectedPayment.toString()
    );

    // body 객체 구성
    const body = {
      id: selectedPayment, // payment_method_id
      name: selectedOption?.name, // 결제 수단 이름
      description: selectedOption?.description, // 설명
      currency: selectedOption?.currency, // 통화
    };

    await axios.post(PAYMENT_METHOD_API_URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    router.push("/checkout/order-summary?lang=" + lang);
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
    await fetchInitialShipping();
    // Payment Option
    await fetchPaymentSummary();
    await fetchStep();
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
  const fetchStep = async () => {
    const res = await axios.get(STEPS_API_URL, {
      headers: {
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    // 등록된 리스트 출력
    const paymentMethodTitle = res.data.paymentMethodTitle;
    await fetchSummaryField("PaymentMethod", paymentMethodTitle);
  };
  const fetchSummaryField = async (field, title) => {
    try {
      if (title !== null && title.trim() !== "") {
        setSummaryData((prev) => ({
          ...prev,
          [field]: title,
        }));
      }
    } catch (error) {
      console.error(`Failed to update ${field} summary:`, error);
    }
  };

  const selectPaymentOption = async (value) => {
    const selectedOption = paymentOptions.find(
      (opt) => opt.id.toString() === value
    );

    setSelectedPayment(value);
    setSummaryData((prev) => ({
      ...prev,
      // PaymentMethod: "Credit Card",
      PaymentMethod: selectedOption.name,
    }));
  };

  useEffect(() => {
    fetchSummary();
  }, []);
  return (
    <BaseLayout>
      <CheckoutProgress
        currentStep="Payment Method"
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
            {lang === "kr" ? "결제방법" : lang === "en" ? "Payment Method" : ""}
          </Heading>

          <Summary
            data={summaryData}
            steps={steps}
            actionMap={{
              ShippingAddress: "Navigate",
              ShippingMethod: "Navigate",
            }}
            language={lang}
          />
          <PaymentMethod
            paymentOptions={paymentOptions}
            selectePaymentOption={selectedPayment}
            onChange={(value) => selectPaymentOption(value)}
            language={lang}
            currency={cartCurrency}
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
          />
        </Box>
      </Flex>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const initialProgress = await fetchInitialProgress(token, "Payment Method");
  const initialCartData = await fetchInitialCartData(token);

  return {
    props: {
      initialProgress,
      initialCartData,
    },
  };
}
