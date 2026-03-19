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
            <Link href="/en/order/order_admin_en">Order</Link>
          </Text>
          <Text fontSize="13.5px" marginRight="20px">
            <Link href="/en/order/release_admin_en">Release</Link>
          </Text>
          <Text fontSize="13.5px">
            <Link href="/en/order/purchase_admin_en">Sales Status</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
