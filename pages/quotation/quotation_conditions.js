import BaseLayout from "../../components/base_layout";
import EstimateNav from "../../components/navi/estimate_nav";
import QuotationNav from "../../components/navi/quotation_nav";

import React from "react";
import dynamic from "next/dynamic";
import style from "../../styles/Home.module.css";

const QuotationConditionsTable = dynamic(
  () => import("../../components/quotation/quotation_conditions_table"),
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
          <h4 className="">견적상황판</h4>
        </div>

        <div className="quotationGrid">
          <QuotationConditionsTable />
        </div>
      </div>
    </BaseLayout>
  );
}
