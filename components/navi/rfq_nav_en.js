/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function RFQNav() {
  const { pathname } = useRouter();

  return (
    <Box className="quotation-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="quotation-list_nav-box">
          <Text
            fontWeight={pathname === "/en/purchase/create" ? "bold" : null}
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/purchase/create">Create RFQ</Link>
          </Text>
          <div></div>
          <Text
            fontWeight={
              pathname === "/en/purchase/lists" ||
              pathname === "/en/purchase/detail"
                ? "bold"
                : null
            }
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/purchase/lists">My RFQ</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
