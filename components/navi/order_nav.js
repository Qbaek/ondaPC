/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function OrderNav() {
  const { pathname } = useRouter();

  return (
    <Box className="order-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="orderlist_nav-box">
          <Text fontSize="13.5px" marginRight="20px">
            <Link href="/order/order_admin">주문관리</Link>
          </Text>
          <Text fontSize="13.5px" marginRight="20px">
            <Link href="/order/release_admin">출고관리</Link>
          </Text>
          <Text fontSize="13.5px">
            <Link href="/order/purchase_admin">매출현황</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
