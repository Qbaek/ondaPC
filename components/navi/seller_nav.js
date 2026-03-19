/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function SellerNav() {
  const { pathname } = useRouter();

  return (
    <Box className="eastimate-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="eastimate-list_nav-box">
          <Text
            fontWeight={
              pathname === "/purchase/create" ||
              pathname === "/purchase/lists" ||
              pathname === "/purchase/detail" ||
              pathname === "/purchase/market"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/purchase/create">견적관리</Link>
          </Text>
          <Text
            fontWeight={
              pathname === "/purchase/request" ||
              pathname === "/purchase/purchase" ||
              pathname === "/purchase/order_lists" ||
              pathname === "/purchase/order_detail"
                ? "bold"
                : null
            }
            fontSize="13.5px"
          >
            <Link href="/purchase/order_lists?page=1">매입관리</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
