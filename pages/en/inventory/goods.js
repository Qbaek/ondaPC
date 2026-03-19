import BaseLayout from "../../../components/base_layout_global";
import InventoryNav from "../../../components/navi/inventory_nav_en";
import InventorySubNav from "../../../components/navi/inventory_sub_nav_en";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";

import React from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";
import { useRouter } from "next/router";

const InventoryStockGrid = dynamic(
  () => import("../../../components/inventory/goods_detail"),
  {
    ssr: false,
  }
);

// 전역변수

export default function InventoryGoodsDetail() {
  const router = useRouter();
  const lang = detectLanguage(router);

  return (
    <BaseLayout>
      <InventoryNav />
      <div id="purchase-list-admin">
        <InventorySubNav />
      </div>

      <div id="quotation_reply_grid">
        <div className={style.quotation_reply_menu}>
          <h4 className="">{getTranslation(lang, "inventoryStatus")}</h4>
        </div>

        <InventoryStockGrid />
      </div>
    </BaseLayout>
  );
}
