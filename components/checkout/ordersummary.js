import { Box, Text, Table, Thead, Tbody, Tr, Th, Td } from "@chakra-ui/react";

export default function CartDetailsOnly({ cartItems, currency, language }) {
  // 텍스트 라벨 다국어 처리
  const labelMap = {
    title: language === "kr" ? "상세내역" : "Cart Details",
    partNumber: language === "kr" ? "부품번호" : "Part Number",
    manufacturer: language === "kr" ? "제조사" : "Manufacturer",
    quantity: language === "kr" ? "수량" : "Quantity",
    unitPrice: language === "kr" ? "단가" : "Unit Price",
    total: language === "kr" ? "공급가액" : "Ext. Total",
  };
  // 금액 포맷 함수
  const formatPrice = (value) => {
    if (currency === "KRW") {
      return `₩${value.toLocaleString("ko-KR")}`;
    } else {
      return `$${value.toFixed(2)}`;
    }
  };

  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md" bg="white">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {labelMap.title}
      </Text>

      <Table variant="simple">
        <Thead bg="gray.50">
          <Tr>
            <Th textTransform="none">{labelMap.partNumber}</Th>
            <Th textTransform="none">{labelMap.manufacturer}</Th>
            <Th textTransform="none">{labelMap.quantity}</Th>
            <Th isNumeric textTransform="none">
              {labelMap.unitPrice}
            </Th>
            <Th isNumeric textTransform="none">
              {labelMap.total}
            </Th>
          </Tr>
        </Thead>
        <Tbody>
          {cartItems.map((item, idx) => (
            <Tr key={idx}>
              <Td>{item.partnumber}</Td>
              <Td>{item.manufacturer}</Td>
              <Td>{item.qty}</Td>
              <Td isNumeric>{formatPrice(item.price_krw)}</Td>
              <Td isNumeric>{formatPrice(item.price_amount)}</Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
}
