import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import RFQNav from "../../../components/navi/rfq_nav_en";

import { useEffect } from "react";
import dynamic from "next/dynamic";
import style from "../../../styles/Home.module.css";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";
import { useRouter } from "next/router";
import { isGoingToIntro } from "../../../provider/auth";

const CreateRFQGrid = dynamic(
  () => import("../../../components/purchase/create_detail"),
  {
    ssr: false,
  }
);

// 전역변수
const axios = require("axios").default;

export default function OrderAdminDetail() {
  const router = useRouter();
  const lang = detectLanguage(router);
  //페이지 로딩시 데이터 반영
  useEffect(() => {
    isGoingToIntro();
  }, []);

  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <RFQNav />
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
          <h4 className="">{getTranslation(lang, "createRfq")}</h4>
        </div>

        <CreateRFQGrid />
      </div>
    </BaseLayout>
  );
}
