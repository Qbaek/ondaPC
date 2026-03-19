/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function InventoryNav() {
  const { pathname } = useRouter();

  return (
    <Box className="eastimate-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="eastimate-list_nav-box">
          <Text
            fontWeight={
              pathname === "/inventory/make" || pathname === "/inventory/goods"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/inventory/make">재고관리</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
