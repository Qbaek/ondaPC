import BaseLayout from "../../../components/base_layout_global";
import EstimateNav from "../../../components/navi/estimate_nav_en";
import QuotationNav from "../../../components/navi/quotation_nav_en";

import React from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";

const QuotationConditionsTable = dynamic(
  () => import("../../../components/quotation/quotation_conditions_table_en"),
  {
    ssr: false,
  }
);

export default function EstimateDetail() {
  return (
    <BaseLayout>
      <EstimateNav />
      <div id="quotation_conditions">
        <QuotationNav />
      </div>
      <div id="quotation_reply_grid">
        <div className={style.quotation_reply_menu}>
          <h4 className="">Quote Status</h4>
        </div>

        <div className="quotationGrid">
          <QuotationConditionsTable />
        </div>
      </div>
    </BaseLayout>
  );
}
