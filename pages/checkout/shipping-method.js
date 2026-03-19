import { Box, Flex, Text, Button, Heading } from "@chakra-ui/react";
import BaseLayout from "../../components/base_layout_checkoutprocess";
import CheckoutProgress from "../../components/checkout/checkoutprogress";
import Summary from "../../components/checkout/summary";
import CartSummary from "../../components/checkout/cartsummary";
import ShippingMethod from "../../components/checkout/shippingmethod";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import { GetCookie } from "../../provider/common";
import { fetchInitialProgress, fetchInitialCartData } from "../../lib/checkout";

export default function ShippingAddress({ initialProgress, initialCartData }) {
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

  // shipping-method 값
  const [isSelected, setIsSelected] = useState("2");
  const [extraShippingInfo, setExtraShippingInfo] = useState({
    carrierName: "",
    accountNumber: "",
  });
  const [summaryData, setSummaryData] = useState([]);
  const [shippingOptions, setShippingOptions] = useState([]);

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
  const [shippingAddressList, setShippingAddressList] = useState([]);
  const [shippingDefaultKey, setShippingDefaultKey] = useState(null);

  const BILLING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/billing-address`;
  const SHIPPING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-address`;
  const PROCESS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/process`;
  const CART_API_URL = `${process.env.ONDA_API_URL}/api/checkout/cart`;
  const SHIPPING_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-method`;
  const STEPS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/steps`;

  const handleContinue = async () => {
    const selectedOption = shippingOptions.find(
      (option) => option.id === isSelected
    );
    const selectedCost = selectedOption.cost; // 안전함

    const body = {
      od_id: orderNumber,
      shipping_method_id: selectedOption.id,
      name: selectedOption.name,
      cost: selectedOption.cost,
      currency: selectedOption.currency,
      set_default: selectedOption.set_default === true ? 1 : 0,
    };

    // 배송 방식이 "3"번이면 추가 필드 검증
    if (
      isSelected === "3" ||
      isSelected === "6" ||
      isSelected === "9" ||
      isSelected === "12" ||
      isSelected === "15" ||
      isSelected === "18" ||
      isSelected === "21" ||
      isSelected === "24"
    ) {
      const { carrierName, accountNumber } = extraShippingInfo;

      const missingCarrier = !carrierName?.trim();
      const missingAccount = !accountNumber?.trim();

      if (lang === "en") {
        if (missingCarrier && missingAccount) {
          alert("Please enter both Carrier Name and Account Number.");
          return;
        } else if (missingCarrier) {
          alert("Please enter Carrier Name.");
          return;
        } else if (missingAccount) {
          alert("Please enter Account Number.");
          return;
        }
      }
      // 검증 통과 시 body에 포함
      body.carrier_name = carrierName;
      body.account_number = accountNumber;
    }

    try {
      const res = await axios.patch(PROCESS_API_URL, body, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      router.push("/checkout/payment-method?lang=" + lang);
    } catch (err) {
      console.error("서버 오류:", err);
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

  const shippingMethodRadioButtonChange = async (selectNo) => {
    // 동적으로 변경한다.
    setIsSelected(selectNo);

    // 선택된 배송 방식 객체 찾기
    const selectedOption = shippingOptions.find(
      (option) => option.id.toString() === selectNo.toString()
    );

    // Cart Summary 가격 업데이트
    const { carrierName, accountNumber } = extraShippingInfo;
    const title = formatShippingSummaryTitle(
      selectedOption,
      carrierName,
      accountNumber,
      cartCurrency,
      lang
    );
    const costNumber = Number(selectedOption.cost);
    setCartShippingAmount(costNumber);
    await fetchShippingMethodSummary(title);
  };

  const handleExtraShippingChange = async (updaterFn) => {
    // updaterFn: (prev) => newInfo
    setExtraShippingInfo((prev) => {
      const newInfo = updaterFn(prev);

      // 선택된 옵션
      const selectedOption = shippingOptions.find(
        (option) => option.id.toString() === isSelected.toString()
      );

      const title = formatShippingSummaryTitle(
        selectedOption,
        newInfo.carrierName,
        newInfo.accountNumber,
        cartCurrency,
        lang
      );
      fetchShippingMethodSummary(title);

      return newInfo; // setExtraShippingInfo에 적용
    });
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

  // 초기에 조회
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

    // 한글이면 로젠
    setExtraShippingInfo({
      carrierName: lang === "kr" ? "로젠" : carrierName,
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
    // step 별 코드 조회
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

  useEffect(() => {
    fetchSummary();
  }, []);
  return (
    <BaseLayout>
      <CheckoutProgress
        currentStep="Shipping Method"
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
            {lang === "kr"
              ? "배송방법"
              : lang === "en"
              ? "Shipping Method"
              : ""}
          </Heading>

          <Summary
            data={summaryData}
            steps={steps}
            actionMap={{
              ShippingAddress: "Navigate",
              PaymentMethod: "Navigate",
            }}
            language={lang}
          />
          <ShippingMethod
            isSelected={isSelected}
            onChange={shippingMethodRadioButtonChange}
            shippingOptions={shippingOptions}
            onExtraChange={handleExtraShippingChange}
            extraInfo={extraShippingInfo}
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
          />
        </Box>
      </Flex>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const initialProgress = await fetchInitialProgress(token, "Shipping Method");
  const initialCartData = await fetchInitialCartData(token);

  return {
    props: {
      initialProgress,
      initialCartData,
    },
  };
}
