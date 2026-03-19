/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Link from "next/link";

export default function EstimateNav() {
  const { pathname } = useRouter();
  const middlePathName = pathname.split("/")[2];

  return (
    <Box className="eastimate-list_nav">
      <Box className="base_container">
        <Box w="260px!important" h="100%"></Box>
        <Box className="eastimate-list_nav-box">
          <Text
            fontWeight={middlePathName == "quotation" ? "bold" : null}
            fontSize="13.5px"
            marginRight="20px"
          >
            <Link href="/en/quotation/quotation_reply_list_en">Quote Mgmt</Link>
          </Text>
          <Text
            fontWeight={middlePathName == "order" ? "bold" : null}
            fontSize="13.5px"
          >
            <Link href="/en/order/order_admin_en">Sales Mgmt</Link>
          </Text>
        </Box>
      </Box>
    </Box>
  );
}
