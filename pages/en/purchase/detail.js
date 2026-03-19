import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import RFQNav from "../../../components/navi/rfq_nav_en";
import React, { useEffect } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/router";
import { useNotification } from "../../../provider/notificationContext"; // ✅ 추가
import { changeReadUpdate } from "../../../provider/auth";
import dynamic from "next/dynamic";

const axios = require("axios").default;

const EstimateGrid = dynamic(
  () => import("../../../components/purchase/lists_detail"),
  {
    ssr: false,
  }
);

export default function QuoteListDetail() {
  const router = useRouter();
  const p_es_id = router.query.es_id;

  const { fetchNotiCount } = useNotification(); // ✅ 전역 알림 갱신 함수 가져오기

  useEffect(() => {
    // changeReadUpdate(115);
    // 페이지 진입 시 알림 벨 숫자만 새로 고침
    // fetchNotiCount(); // ✅ 호출
  }, []);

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
