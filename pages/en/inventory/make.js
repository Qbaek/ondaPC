import BaseLayout from "../../../components/base_layout_global";
import InventoryNav from "../../../components/navi/inventory_nav_en";
import InventorySubNav from "../../../components/navi/inventory_sub_nav_en";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";
import { useRouter } from "next/router";
import { Text, Radio, RadioGroup, Stack } from "@chakra-ui/react";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";

const MakeInventoryGrid = dynamic(
  () => import("../../../components/inventory/make_detail"),
  {
    ssr: false,
  }
);

// 전역변수
const axios = require("axios").default;

export default function InventoryMake() {
  const router = useRouter();
  const lang = detectLanguage(router);
  return (
    <BaseLayout>
      <InventoryNav />
      <div id="purchase-list-admin">
        <InventorySubNav />
      </div>

      <div
        id="quotation_reply_grid"
        className="quote_reply_gird"
        style={{
          maxWidth: "1500px",
          margin: "0 auto",
        }}
      >
        <div className={style.quotation_reply_menu}>
          <h4 className="">{getTranslation(lang, "inventoryTitle")}</h4>
        </div>

        <MakeInventoryGrid />
      </div>
    </BaseLayout>
  );
}
