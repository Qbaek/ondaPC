import BaseLayout from "../../components/base_layout";
import SellerNav from "../../components/navi/seller_nav";
import RFQNav from "../../components/navi/rfq_nav";
import React, { useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/router";
import { GetCookie } from "../../provider/common";
import { decodeTokenParameter } from "../../provider/auth";
import dynamic from "next/dynamic";

const axios = require("axios").default;

const EstimateGrid = dynamic(
  () => import("../../components/purchase/lists_detail"),
  {
    ssr: false,
  }
);

export default function QuoteListDetail() {
  const router = useRouter();
  const p_es_id = router.query.es_id;

  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <RFQNav />
      </div>
      <div className="rfq_contents">
        <div>
          <EstimateGrid es_id={p_es_id} />
        </div>
      </div>
    </BaseLayout>
  );
}
