import { Box, Flex, Text, Button } from "@chakra-ui/react";
import { useRouter } from "next/router";

export default function CheckoutProgress({
  currentStep,
  completedSteps,
  steps,
  language,
}) {
  const router = useRouter();
  // ✅ label 번역 맵
  const labelMap = {
    Cart: language === "kr" ? "장바구니" : "Cart",
    "Billing Address": language === "kr" ? "청구지 주소" : "Billing Address",
    "Shipping Address": language === "kr" ? "배송지" : "Shipping Address",
    "Shipping Method": language === "kr" ? "배송방법" : "Shipping Method",
    "Payment Method": language === "kr" ? "결제방법" : "Payment Method",
    "Order Summary": language === "kr" ? "주문정보" : "Order Summary",
  };
  return (
    <Box px={6} py={6} position="relative" maxWidth="1400px" margin="0 auto">
      {/* 진행선 (선 위에 원이 얹혀 있음) */}
      <Box
        position="absolute"
        top="36px"
        left="calc((100% / 5) * 0.5 + 14px)"
        right="calc((100% / 5) * 0.5 + 14px)"
        height="2px"
        bg="gray.300"
        zIndex={0}
      />

      <Flex
        as="nav"
        justify="space-between"
        align="center"
        position="relative"
        zIndex={1}
      >
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.label);
          const isCurrent = step.label === currentStep;

          // ✅ 실제 표시할 텍스트는 변환된 label 사용
          const translatedLabel = labelMap[step.label] || step.label;

          return (
            <Flex
              key={step.label}
              direction="column"
              align="center"
              flex={1}
              minW="100px"
            >
              {/* Indicator (원 안에 체크 또는 파란 점) */}
              <Box
                boxSize="28px"
                borderRadius="full"
                bg={
                  isCompleted ? "green.500" : isCurrent ? "white" : "gray.300"
                }
                border={isCurrent ? "3px solid #007aa3" : "none"}
                display="flex"
                alignItems="center"
                justifyContent="center"
                mb={2}
              >
                {isCompleted ? (
                  <Text color="white" fontSize="md">
                    ✔
                  </Text>
                ) : isCurrent ? (
                  <Box boxSize="10px" bg="#007aa3" borderRadius="full" />
                ) : null}
              </Box>

              {/* Step label */}
              {isCompleted ? (
                <Button
                  variant="link"
                  size="sm"
                  colorScheme="green"
                  onClick={() => router.push(step.path)}
                >
                  {translatedLabel}
                </Button>
              ) : isCurrent ? (
                <Text fontWeight="bold" color="blue.600" fontSize="sm">
                  {translatedLabel}
                </Text>
              ) : (
                <Text color="gray.500" fontSize="sm">
                  {translatedLabel}
                </Text>
              )}
            </Flex>
          );
        })}
      </Flex>
    </Box>
  );
}
