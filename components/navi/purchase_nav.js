/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function PurchaseNav() {
  const { pathname } = useRouter();

  return (
    <Box className="quotation-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="quotation-list_nav-box">
          <Text
            fontWeight={
              pathname === "/purchase/order_lists" ||
              pathname === "/purchase/order_detail"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/purchase/order_lists">주문내역</Link>
          </Text>
          <div></div>
          <Text
            fontWeight={pathname === "/purchase/purchase" ? "bold" : null}
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/purchase/purchase">매입현황</Link>
          </Text>
          <div></div>
        </Box>
      </Box>
    </Box>
  );
}
