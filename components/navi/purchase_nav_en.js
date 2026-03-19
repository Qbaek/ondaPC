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
              pathname === "/en/purchase/order_lists" ||
              pathname === "/en/purchase/order_detail"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/purchase/order_lists">Confirm Order</Link>
          </Text>
          <Text
            fontWeight={pathname === "/en/purchase/purchase" ? "bold" : null}
            fontSize="13.5px"
          >
            <Link href="/en/purchase/purchase">Purchase Status</Link>
          </Text>
          <div></div>
        </Box>
      </Box>
    </Box>
  );
}
