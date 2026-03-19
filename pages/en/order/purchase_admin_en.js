import BaseLayout from "../../../components/base_layout_global";
import EstimateNav from "../../../components/navi/estimate_nav_en";
import OrderNav from "../../../components/navi/order_nav_en";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";

const PurchaseAdminGrid = dynamic(
  () => import("../../../components/order/purchase_table_en"),
  {
    ssr: false,
  }
);

// 전역변수
const axios = require("axios").default;

export default function OrderAdminDetail() {
  return (
    <BaseLayout>
      <EstimateNav />
      <div id="purchase-list-admin">
        <OrderNav />
      </div>

      <div id="quotation_reply_grid">
        <div className={style.quotation_reply_menu}>
          <h4 className="">Sales Status</h4>
        </div>

        <PurchaseAdminGrid />
      </div>
    </BaseLayout>
  );
}
