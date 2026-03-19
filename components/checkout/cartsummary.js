import { Box, Text, Divider, Flex, Button } from "@chakra-ui/react";
import React from "react";

export default function CartSummary({
  componentsCount,
  componentsPrice,
  shippingCost,
  isContinueDisabled = false,
  onContinue = () => {},
  currency,
  language,
  taxAmount,
  isFinal = false, // 결제바로전단계인지 확인
}) {
  // 한국인 경우 부가세 세금 추가
  const total = componentsPrice + shippingCost + taxAmount;
  const continueText =
    language === "kr"
      ? isFinal === true
        ? "결제하기"
        : "계속하기"
      : isFinal === true
      ? "Continue to Payment"
      : "Continue";

  // ✅ 텍스트 번역 맵
  const labelMap = {
    title: language === "kr" ? "장바구니 내역" : "Cart Summary",
    components: language === "kr" ? "공급가액" : "Components",
    shipping: language === "kr" ? "배송비" : "Shipping Cost",
    tax: language === "kr" ? "부가세" : "Tax",
    total: language === "kr" ? "결제금액" : "Total",
    continue: continueText,
  };

  const currencySymbol = currency === "KRW" ? "₩" : "$";
  const formatNumber = (value) => {
    return currency === "KRW"
      ? new Intl.NumberFormat("ko-KR").format(value)
      : new Intl.NumberFormat("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value);
  };

  return (
    <>
      <Box borderWidth="1px" borderRadius="md" p={4} bg="white">
        <Text fontSize="lg" fontWeight="bold" mb={4}>
          {labelMap.title}
        </Text>

        <Divider mb={4} borderColor="gray.200" />

        <Flex mb={2} justify="space-between">
          <Text fontWeight="semibold" color="gray.700" minW="150px">
            {labelMap.components} ({componentsCount}):
          </Text>
          <Text color="gray.800" textAlign="right">
            {currencySymbol} {formatNumber(componentsPrice)}
          </Text>
        </Flex>

        {/* 한국이 아닌 경우 미노출 한국이 아닌 경우는 부가세가 0  */}
        {taxAmount > 0 && (
          <Flex mb={4} justify="space-between">
            <Text fontWeight="semibold" color="gray.700" minW="150px">
              {labelMap.tax}:
            </Text>
            <Text color="gray.800" textAlign="right">
              {currencySymbol} {formatNumber(taxAmount)}
            </Text>
          </Flex>
        )}

        <Flex mb={4} justify="space-between">
          <Text fontWeight="semibold" color="gray.700" minW="150px">
            {labelMap.shipping}:
          </Text>
          <Text color="gray.800" textAlign="right">
            {currencySymbol} {formatNumber(shippingCost)}
          </Text>
        </Flex>

        <Divider mb={4} borderColor="gray.200" />

        <Flex justify="space-between">
          <Text fontWeight="semibold" color="gray.700" minW="150px">
            {labelMap.total} ({currency}):
          </Text>
          <Text
            fontSize="lg"
            fontWeight="bold"
            color="gray.800"
            textAlign="right"
          >
            {currencySymbol} {formatNumber(total)}
          </Text>
        </Flex>
      </Box>

      <Box mt={4}>
        <Button
          colorScheme="blue"
          isFullWidth
          isDisabled={isContinueDisabled}
          onClick={onContinue}
        >
          {labelMap.continue}
        </Button>
      </Box>
    </>
  );
}
