import { useState, useEffect } from "react";
import { Box, Flex, Text, HStack, VStack } from "@chakra-ui/react";

const SimplePieChart = ({
  chartData,
  onRefresh = null,
  title = "총",
  isLoading = false,
}) => {
  // 실제 데이터 사용 (테스트 데이터를 사용하고 있으니 실제 사용 시 chartData로 변경)
  const data = chartData;

  const total = data.reduce((sum, item) => sum + item.value, 0);

  // 최소값 보정 처리: 그래프가 그려지도록 비율 조정
  const adjustedData =
    total === 0
      ? data.map((item) => ({ ...item, value: 1 })) // 모든 값이 0이라면 균등 분배
      : data.map((item) => ({ ...item, value: Math.max(item.value, 0.01) })); // 최소값 보정

  const adjustedTotal = adjustedData.reduce((sum, item) => sum + item.value, 0);

  // SVG 원형 그래프 계산
  const centerX = 60;
  const centerY = 60;
  const radius = 50;

  // 각 섹션의 SVG 경로 생성
  let startAngle = 0;
  const sections = [];

  adjustedData.forEach((item) => {
    const percentage = item.value / adjustedTotal;
    const angle = percentage * 360;
    const endAngle = startAngle + angle;

    const startRadians = ((startAngle - 90) * Math.PI) / 180;
    const endRadians = ((endAngle - 90) * Math.PI) / 180;

    const startX = centerX + radius * Math.cos(startRadians);
    const startY = centerY + radius * Math.sin(startRadians);
    const endX = centerX + radius * Math.cos(endRadians);
    const endY = centerY + radius * Math.sin(endRadians);

    const largeArcFlag = angle > 180 ? 1 : 0;

    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${startX} ${startY}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`,
      "Z",
    ].join(" ");

    sections.push({
      path: pathData,
      color: item.color,
      label: item.label,
      value: item.value,
      percentage,
    });

    startAngle = endAngle;
  });

  return (
    <Box
      borderWidth="1px"
      borderRadius="md"
      overflow="hidden"
      boxShadow="sm"
      bg="white"
      maxW="800px"
    >
      <Flex flexDirection={{ base: "column", md: "row" }} gap={5}>
        {/* 왼쪽: SVG 원형 그래프 */}
        <Box
          width={{ base: "100%", md: "120px" }}
          height="120px"
          position="relative"
        >
          <svg width="120" height="120" viewBox="0 0 120 120">
            {/* 데이터가 없거나 총합이 0인 경우 빈 원 표시 */}
            {total === 0 || data.length === 0 ? (
              <circle
                cx={centerX}
                cy={centerY}
                r={radius}
                fill="#E2E8F0"
                stroke="white"
                strokeWidth="1"
              />
            ) : (
              sections.map((section, index) => (
                <path
                  key={index}
                  d={section.path}
                  fill={section.color}
                  stroke="white"
                  strokeWidth="1"
                />
              ))
            )}

            {/* 도넛 효과를 위한 중앙 흰색 원 */}
            <circle cx={centerX} cy={centerY} r={radius * 0.6} fill="white" />
          </svg>
          {/* 중앙 텍스트 */}
          <Flex
            position="absolute"
            top="50%"
            left="50%"
            transform="translate(-50%, -50%)"
            direction="column"
            align="center"
          >
            <Text fontSize="xs" color="gray.500" lineHeight="1">
              {title}
            </Text>
            <Text fontSize="md" fontWeight="bold" lineHeight="1">
              {total}
            </Text>
          </Flex>
        </Box>
        {/* 중앙: 숫자 지표 */}
        <HStack spacing={4} justifyContent="center" flex={1} flexWrap="wrap">
          {data.map((item, index) => (
            <VStack
              key={index}
              align="center"
              p={3}
              borderRadius="md"
              spacing={1}
              flex={1}
              minW="100px"
            >
              <Flex alignItems="center" className="graph_list">
                <Box
                  w="10px"
                  h="10px"
                  borderRadius="full"
                  bg={item.color}
                  mr={2}
                />
                <Text fontSize="lg" fontWeight="bold" color="gray.700">
                  {item.value}
                </Text>
              </Flex>
              <Text fontSize="sm" color="gray.600">
                {item.label}
              </Text>
            </VStack>
          ))}
        </HStack>

        {/* 오른쪽: 액션 버튼 (onRefresh 함수가 있을 때만 표시) */}
        {/* {onRefresh && (
          <Flex
            direction="column"
            align="stretch"
            justifyContent="center"
            minWidth="120px"
            className="search_graph_reload"
          >
            <Box
              as="button"
              py={2}
              px={4}
              bg="blue.500"
              color="white"
              borderRadius="md"
              fontSize="sm"
              fontWeight="medium"
              _hover={{ bg: "blue.600" }}
              mb={2}
              onClick={onRefresh}
              isDisabled={isLoading}
              opacity={isLoading ? 0.7 : 1}
            >
              {isLoading ? "로딩 중..." : "새로 고침"}
            </Box>
          </Flex>
        )} */}
      </Flex>
    </Box>
  );
};

export default SimplePieChart;
