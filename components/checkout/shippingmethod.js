import {
  Box,
  Flex,
  Text,
  Input,
  Radio,
  RadioGroup,
  Stack,
} from "@chakra-ui/react";

export default function ShippingMethod({
  isSelected,
  onChange,
  shippingOptions,
  onExtraChange,
  extraInfo,
  language, // ✅ 추가: KRW 여부 확인용
}) {
  const handleChange = (selectedNo) => {
    if (onChange) onChange(selectedNo);
  };

  const handleExtraChange = (field, value) => {
    if (onExtraChange) {
      onExtraChange((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  // ✅ 텍스트 다국어 라벨맵
  const labelMap = {
    title: language === "kr" ? "배송 방법 선택" : "Select a Shipping Method",
    primary: language === "kr" ? "선호" : "Primary method",
    carrier: language === "kr" ? "택배사명 *" : "Carrier Name *",
    carrierPh:
      language === "kr" ? "택배사명을 입력하세요" : "Enter Carrier Name",
    account: language === "kr" ? "계정번호 *" : "Account Number *",
    accountPh:
      language === "kr" ? "계정번호를 입력하세요" : "Enter Account number",
  };
  // 택배사를 고정으로 쓰는 계정 번호임
  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md" bg="white">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {labelMap.title}
      </Text>

      <RadioGroup onChange={handleChange} value={isSelected}>
        <Stack spacing={4}>
          {shippingOptions.map((option) => (
            <Box
              key={option.id}
              border="1px solid"
              borderColor={isSelected === option.id ? "blue.400" : "gray.200"}
              borderRadius="md"
              p={4}
            >
              <Flex justify="space-between" align="flex-start">
                <Flex>
                  <Radio value={option.id} colorScheme="blue" mt={1} />
                  <Box ml={3}>
                    <Text fontWeight="semibold">{option.title}</Text>
                  </Box>
                </Flex>

                {option.set_default && (
                  <Flex align="center" color="gray.600" fontSize="sm">
                    {labelMap.primary}
                  </Flex>
                )}
              </Flex>

              {["3", "6", "9", "12", "15", "18", "21", "24"].includes(
                option.id
              ) &&
                isSelected === option.id && (
                  <Box mt={4}>
                    <Box mb={3}>
                      <Text fontSize="sm" mb={1} fontWeight="medium">
                        {labelMap.carrier}
                      </Text>
                      <Input
                        placeholder={labelMap.carrierPh}
                        value={
                          language === "kr"
                            ? "로젠"
                            : extraInfo?.carrierName || ""
                        }
                        isDisabled={language === "kr"}
                        onChange={(e) =>
                          handleExtraChange("carrierName", e.target.value)
                        }
                      />
                    </Box>

                    {language !== "kr" && (
                      <Box mb={3}>
                        <Text fontSize="sm" mb={1} fontWeight="medium">
                          {labelMap.account}
                        </Text>
                        <Input
                          placeholder={labelMap.accountPh}
                          value={extraInfo?.accountNumber || ""}
                          onChange={(e) =>
                            handleExtraChange("accountNumber", e.target.value)
                          }
                        />
                      </Box>
                    )}
                  </Box>
                )}
            </Box>
          ))}
        </Stack>
      </RadioGroup>
    </Box>
  );
}
