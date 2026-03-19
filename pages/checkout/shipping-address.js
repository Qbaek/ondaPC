import { Box, Flex, Checkbox, Heading } from "@chakra-ui/react";
import BaseLayout from "../../components/base_layout_checkoutprocess";
import CheckoutProgress from "../../components/checkout/checkoutprogress";
import Summary from "../../components/checkout/summary";
import CartSummary from "../../components/checkout/cartsummary";
import AddressInput from "../../components/checkout/addressinput";
import AddressList from "../../components/checkout/addresslist";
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
  const [summaryData, setSummaryData] = useState([]);
  const [shippingAddressList, setShippingAddressList] = useState([]);
  const [shippingDefaultKey, setShippingDefaultKey] = useState(null);
  const [isSameAsBilling, setIsSameAsBilling] = useState(false);
  const [shippingInitialData, setShippingInitialData] = useState(null);
  // Continue 눌렀을때 데이터 저장하기 위함
  const [saveBillingAddress, setSaveBillingAddress] = useState(null);
  const [saveShippingAddress, setSaveShippingAddress] = useState(null);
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
  const [shippingOptions, setShippingOptions] = useState([]);
  // payment-method 값
  const [paymentOptions, setPaymentOptions] = useState([]);
  const [selectedPayment, setSelectedPayment] = useState(""); // 선택된값

  const [shippingTitle, setShippingTitle] = useState(null);

  const [completedSteps, setCompletedSteps] = useState([]);

  const PHONE_API_URL = `${process.env.ONDA_API_URL}/api/checkout/phone`;
  const BILLING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/billing-address`;
  const SHIPPING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-address`;
  const PROCESS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/process`;
  const CART_API_URL = `${process.env.ONDA_API_URL}/api/checkout/cart`;
  const SHIPPING_METHOD_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-method`;
  const STEPS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/steps`;

  const completedStepsUpdate = async () => {
    const steps = [
      "Cart",
      "Shipping Method",
      "Payment Method",
      "Order Summary",
    ];
    const rest = await axios.get(PROCESS_API_URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
      params: {
        currentStep: "Shipping Address",
      },
    });

    setCompletedSteps(rest.data.data);
  };

  const fetchShippingSummaryFirst = async () => {
    // 처음에 billingAddressSumarry 부를때는 백에서 가져온 값으로 넣어야 한다.
    await fetchBillingAddressSummary(true);
    // 처음에 ShippingAddressSummary 부를때는 백에서 선택된 set_default 값을 선택되야 한다.
    const shipping = await fetchShippingAddressSummary(true);
    updateSummaryField("ShippingAddress", shipping);
    // Shipping-Method 조회
    await fetchStep();
  };

  const fetchStep = async () => {
    const res = await axios.get(STEPS_API_URL, {
      headers: {
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    // 등록된 리스트 출력
    const shippingMethodTitle = res.data.shippingMethodTitle;
    const paymentMethodTitle = res.data.paymentMethodTitle;

    await fetchSummaryField("ShippingMethod", shippingMethodTitle);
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
  const fetchBillingAddressSummary = async (isInitial = false) => {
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
      if (isInitial) {
        // 최초 호출 시에는  백에 저장된 값으로 가져온다.
        setSummaryData({
          ...response.data.summary,
          BillingAddress: billing,
        });
        setSaveBillingAddress(billing);
      } else {
        updateSummaryField("BillingAddress", billing);
      }
    } catch (error) {
      console.error("Failed to fetch billing summary:", error);
    }
  };

  const fetchShippingAddressSummary = async (isInitial = false) => {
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
      setShippingAddressList(response.data.shippingAdressLists || []);
      // 처음에는  set_default 로 선언된 것을  Shipping Address id를 선택하고 그 후에는 화면에서 선택한것으로
      if (isInitial) {
        setShippingDefaultKey(response.data.shippingAddressKey || null);
        setSaveShippingAddress(shipping);
      }
      return shipping;
    } catch (error) {
      console.error("Failed to fetch summary:", error);
    }
  };

  const handleSameShippingBillingBoxChange = (e) => {
    const checked = e.target.checked;
    const billing = summaryData.BillingAddress;
    if (
      checked &&
      (!billing ||
        !billing.address_line ||
        !billing.postal_code ||
        !billing.country_code)
    ) {
      alert("Please enter your Billing Address.");
      setIsSameAsBilling(false);
      setShippingInitialData(null);
      return;
    }
    setIsSameAsBilling(checked);
    setShippingInitialData(checked ? billing : null);
  };

  const handleContinue = async () => {
    const billingAddressBody = saveBillingAddress;
    const shippingAddressBody = saveShippingAddress;

    const body = {
      billing_address: billingAddressBody,
      shipping_address: shippingAddressBody,
      s_od_id: orderNumber,
    };
    await axios.post(PROCESS_API_URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    router.push("/checkout/shipping-method?lang=" + lang);
  };
  const handleUpdateBillingAddress = async (newAddress) => {
    // Billing Address 생성시
    if (!newAddress.id) {
      const URL = BILLING_API_URL;
      const result = await axios.post(URL, newAddress, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });
      const billingAddressBody = {
        id: result.data.data.id,
        address_line: newAddress.address_line,
        country_code: newAddress.country_code,
        country_name: newAddress.country_name,
        set_default: newAddress.set_default,
        postal_code: newAddress.postal_code,
      };

      setSaveBillingAddress(billingAddressBody);
      // Billing Address 변경시
    } else {
      const billingUrl = BILLING_API_URL;
      const billingAddressBody = {
        id: newAddress.id,
        address_line: newAddress.address_line,
        country_code: newAddress.country_code,
        country_name: newAddress.country_name,
        set_default: newAddress.set_default,
        postal_code: newAddress.postal_code,
      };

      // // 실제 운영에다가 업데이트
      const res = await axios.patch(billingUrl, billingAddressBody, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });
      setSaveBillingAddress(billingAddressBody);
    }
    await fetchBillingAddressSummary(false);
  };
  const handleUpdatePhoneNumber = async (newPhone) => {
    const phoneBody = {
      phone: newPhone,
    };

    // // 실제 운영에다가 업데이트
    const res = await axios.patch(PHONE_API_URL, phoneBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    updateSummaryField("Phone", newPhone);
  };
  const handleShippingCreateFirst = async (savedAddress, isNew) => {
    const billing = summaryData.BillingAddress;
    const phone = summaryData.Phone;
    if (!phone) {
      if (lang === "kr") {
        alert("전화번호를 입력해주세요.");
        return;
      } else {
        alert("Please enter your Phone Number.");
        return;
      }
    }
    if (
      !billing ||
      !billing.address_line ||
      !billing.postal_code ||
      !billing.country_code
    ) {
      if (lang === "kr") {
        alert("청구지 주소를 입력해주세요.");
      } else {
        alert("Please enter your Billing Address.");
      }
      setIsSameAsBilling(false);
      setShippingInitialData(null);
      return;
    }

    await handleShippingCreateAddress(savedAddress);
  };

  const handleShippingAddressEdit = async (savedAddress, isNew) => {
    // 신규 주소
    if (isNew) {
      await handleShippingCreateAddress(savedAddress);
    } else {
      // 기존 주소 업데이트
      await handleShippingUpdateAddress(savedAddress);
    }
  };

  const handleShippingCreateAddress = async (savedAddress) => {
    try {
      const URL = SHIPPING_API_URL;
      const result = await axios.post(URL, savedAddress, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      const address = result.data.data;
      const fullAddress =
        address.address_line +
        "," +
        address.postal_code +
        "," +
        address.country_name;

      const newItem = {
        id: address.id.toString(),
        address_line: address.address_line,
        postal_code: address.postal_code,
        country_code: address.country_code,
        country_name: address.country_name,
        set_default: address.set_default === 1 ? true : false,
        label: fullAddress,
      };
      // 기존 shipping list 가 set_default 가 업데이트 될수 있어서 재 업데이트
      fetchShippingAddressSummary(false);
      // 생성된 Shipping Address 를 summary 에 업데이트
      updateSummaryField("ShippingAddress", fullAddress);
      // 새로 생성된 Shipping Address 를 리스트에 추가
      setShippingAddressList((prevList) => [...prevList, newItem]);
      // 새로 생성된 Shipping Address 를 선택
      setShippingDefaultKey(newItem.id);
      setSaveShippingAddress(newItem);
    } catch (error) {
      console.error("Failed to create address:", error);
    }
  };

  const handleShippingUpdateAddress = async (savedAddress) => {
    const URL = SHIPPING_API_URL;
    const body = {
      id: savedAddress.id,
      address_line: savedAddress.address_line,
      postal_code: savedAddress.postal_code,
      country_code: savedAddress.country_code,
      country_name: savedAddress.country_name,
      set_default: savedAddress.set_default,
    };
    await axios.patch(URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    const shipping = await fetchShippingAddressSummary(false);
    // Radio 버튼이 선택된 id가 업데이트 되면 변경하고 아니면  변경할 것
    if (shippingDefaultKey === savedAddress.id) {
      updateSummaryField("ShippingAddress", shipping);
      setSaveShippingAddress(body);
    }
  };

  const handleShippingAddressSelect = (selectedAddress) => {
    const fullAddress = `${selectedAddress.label}`;
    updateSummaryField("ShippingAddress", fullAddress);
    // 선택된 Shipping Address id를 업데이트
    setShippingDefaultKey(selectedAddress.id);
    setSaveShippingAddress(selectedAddress);
  };
  // Billing Address 와 Shipping Address 가 변경될때 Summary에 반영하기 위함
  const updateSummaryField = (field, value) => {
    setSummaryData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  useEffect(() => {
    completedStepsUpdate();
    fetchShippingSummaryFirst();
  }, []);

  const getShippingEqualsBillingText = (language) => {
    return language === "kr"
      ? "배송지 주소는 청구지 주소와 동일합니다."
      : "Shipping address is the same as billing address.";
  };

  return (
    <BaseLayout>
      <CheckoutProgress
        currentStep="Shipping Address"
        completedSteps={initialProgress.completedSteps}
        steps={steps}
        currency={initialProgress.currency}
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
            {lang === "kr" ? "배송지" : lang === "en" ? "Shipping Address" : ""}
          </Heading>

          <Summary
            data={summaryData}
            steps={steps}
            onUpdateBillingAddress={handleUpdateBillingAddress}
            onUpdatePhone={handleUpdatePhoneNumber} // 🔹 새로 추가
            actionMap={{
              Phone: "Update",
              BillingAddress: "Update",
              ShippingMethod: "Navigate",
              PaymentMethod: "Navigate",
            }}
            language={lang}
          />

          {shippingAddressList.length === 0 && shippingDefaultKey === null ? (
            <Checkbox
              borderColor="gray.400"
              colorScheme="blue"
              mb={4}
              isChecked={isSameAsBilling}
              onChange={handleSameShippingBillingBoxChange}
            >
              {getShippingEqualsBillingText(lang)}
            </Checkbox>
          ) : null}

          {shippingAddressList.length > 0 && shippingDefaultKey !== null ? (
            <AddressList
              addressList={shippingAddressList}
              onSave={(address, isNew) => {
                handleShippingAddressEdit(address, isNew); // 백엔드 처리용
              }}
              defaultAddress={shippingDefaultKey}
              onChange={handleShippingAddressSelect}
              language={lang}
            />
          ) : (
            <AddressInput
              key={isSameAsBilling ? "billing" : "manual"}
              title={
                lang === "kr" ? "배송지" : "Select a Shipping Address Option"
              }
              initialData={shippingInitialData}
              onSave={handleShippingCreateFirst}
              language={lang}
            />
          )}
        </Box>

        <Box w="300px" display="flex" flexDirection="column" ml={6} mt={14}>
          <CartSummary
            componentsCount={cartTotalCount}
            componentsPrice={cartTotalAmount}
            shippingCost={cartShippingAmount}
            isContinueDisabled={
              !summaryData?.BillingAddress || !summaryData?.ShippingAddress
            }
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
  const initialProgress = await fetchInitialProgress(token, "Shipping Address");
  const initialCartData = await fetchInitialCartData(token);

  return {
    props: {
      initialProgress,
      initialCartData,
    },
  };
}
