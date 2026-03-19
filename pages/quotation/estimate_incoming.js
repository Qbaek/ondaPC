import BaseLayout from "../../components/base_layout";
import EstimateNav from "../../components/navi/estimate_nav";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { SetToken, SetCookie, GetCookie } from "../../provider/common";
import { forceLogin } from "../../provider/auth";

const EstimateGrid = dynamic(() => import("../../components/estimate_incoming"), {
  ssr: false,
});

// 전역변수
const axios = require("axios").default;

export default function EstimateDetail() {
  const router = useRouter();
  const { p_es_id, admin_mb_no } = router.query;

  useEffect(() => {
    checkAdmin(p_es_id, admin_mb_no);
    // checkEstimateData(p_es_id);
  }, []);

  const checkEstimateData = async (p_es_id) => {
    const URL = `${process.env.ONDA_API_URL}/api/quotation/list/${p_es_id}`;
    const res = await axios.get(URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
  };

  // 관리자 로그인 여부 확인
  // 해당 코드 부재시, 관리자 이외에 견적 정보 노출됨
  const checkAdmin = async (p_es_id, admin_mb_no) => {
    if (admin_mb_no != undefined) {
      const URL = `${process.env.ONDA_API_URL}/api/user/admin_check?mb_no=${admin_mb_no}`;
      const res = await axios.get(URL);
      // 관리자인 경우
      if (res.data.data.isAdmin === true) {
        await loadData(p_es_id);
      }
    }
  };

  const isAdminRequest = async (goEstimate) => {
    // p_es_id 있는 값으로 무조건 로그인 하려면
    const accessToken = await forceLogin(goEstimate.mb_id);
    await SetToken(accessToken);
    await SetCookie("isOndaPartsLogin", 1);
    window.location.replace(`/estimate/detail?es_id=${p_es_id}`);
  };

  // p_es_id 로 go_estimate 요청
  const loadData = async (p_es_id) => {
    await axios
      .get(`${process.env.ONDA_API_URL}/api/quotation/list/${p_es_id}`)
      .then((res) => {
        isAdminRequest(res.data.data.estimate);
      });
  };

  return (
    <BaseLayout>
      <EstimateNav />
      <div className="flex-center">
        <EstimateGrid  />
      </div>
    </BaseLayout>
  );
}
