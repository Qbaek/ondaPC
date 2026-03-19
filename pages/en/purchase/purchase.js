import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import PurchaseNav from "../../../components/navi/purchase_nav_en";
import SearchBox from "../../../components/SearchBox";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";
import { Text, Radio, RadioGroup, Stack } from "@chakra-ui/react";
import { isGoingToIntro } from "../../../provider/auth";
const PurchaseStatusGrid = dynamic(
  () => import("../../../components/purchase/purchase_detail"),
  {
    ssr: false,
  }
);

// 전역변수
const axios = require("axios").default;

export default function PurchaseStatusDetail() {
  useEffect(() => {
    isGoingToIntro();
  }, []);
  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <PurchaseNav />
      </div>

      <div id="quotation_reply_grid">
        <div className={style.quotation_reply_menu}>
          <h4 className="">Purchase Status</h4>
        </div>

        <PurchaseStatusGrid />
      </div>
    </BaseLayout>
  );
}
