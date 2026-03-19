import BaseLayout from "../../../components/base_layout_global";
import EstimateNav from "../../../components/navi/estimate_nav_en";
import OrderNav from "../../../components/navi/order_nav_en";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";
import { Text, Radio, RadioGroup, Stack } from "@chakra-ui/react";

const OrderAdminGrid = dynamic(
  () => import("../../../components/order/order_table_en"),
  {
    ssr: false,
  }
);

// 전역변수
const axios = require("axios").default;

export default function OrderAdminDetail() {
  const changeMenu = () => {};

  return (
    <BaseLayout>
      <EstimateNav />
      <div id="order-list-admin">
        <OrderNav />
      </div>
      <div id="quotation_reply_grid">
        <div className={style.quotation_reply_menu}>
          <h4 className="">Order</h4>
        </div>
        <OrderAdminGrid />
      </div>
    </BaseLayout>
  );
}
