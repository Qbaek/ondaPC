import { Box, Flex, Text, Radio, RadioGroup, Stack } from "@chakra-ui/react";

export default function PaymentMethod({
  paymentOptions,
  selectePaymentOption,
  onChange,
  language,
  currency,
}) {
  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md" bg="white">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {language === "en" ? "Select a Payment Option" : "결제방법"}
      </Text>

      <RadioGroup onChange={onChange} value={selectePaymentOption}>
        <Stack spacing={4}>
          {paymentOptions.map((option) => (
            <Box
              key={option.id}
              border="1px solid"
              borderColor={
                selectePaymentOption === option.id ? "blue.400" : "gray.200"
              }
              borderRadius="md"
              p={4}
            >
              <Flex justify="space-between" align="flex-start">
                <Flex>
                  <Radio
                    value={option.id}
                    colorScheme="blue"
                    mt={1}
                    isDisabled={
                      (option.name === "Escrow" ||
                        option.name === "에스크로") &&
                      currency === "USD"
                    } // ✅ 여기 추가
                  />
                  <Box ml={3}>
                    <Text fontWeight="semibold">{option.name}</Text>
                    {option.description && (
                      <Text fontSize="sm" color="gray.600" mt={1}>
                        {option.description}
                      </Text>
                    )}
                  </Box>
                </Flex>
              </Flex>
            </Box>
          ))}
        </Stack>
      </RadioGroup>
    </Box>
  );
}
