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
              pathname === "/en/purchase/create" ||
              pathname === "/en/purchase/lists" ||
              pathname === "/en/purchase/detail" ||
              pathname === "/en/purchase/market"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/purchase/create">RFQ Mgmt</Link>
          </Text>
          <Text
            fontWeight={
              pathname === "/en/purchase/request" ||
              pathname === "/en/purchase/purchase" ||
              pathname === "/en/purchase/order_lists" ||
              pathname === "/en/purchase/order_detail"
                ? "bold"
                : null
            }
            fontSize="13.5px"
          >
            <Link href="/en/purchase/order_lists?page=1">Purchase Mgmt</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
