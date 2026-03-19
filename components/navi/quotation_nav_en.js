/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function QuotationNav() {
  const { pathname } = useRouter();

  return (
    <Box className="quotation-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="quotation-list_nav-box">
          <Text
            color={pathname === "/estimate/select" ? null : "bold"}
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/quotation/quotation_reply_list_en">
              Submit Quote
            </Link>
          </Text>
          <div></div>
          <Text
            color={
              pathname === "/quotation/quotation_reply_list" ? "bold" : null
            }
            fontSize="13.5px"
          >
            <Link href="/en/quotation/quotation_condition_en">
              Quote Status
            </Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
