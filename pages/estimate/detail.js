import BaseLayout from "../../components/base_layout";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import { decodeTokenParameter } from "../../provider/auth";
import { SetToken, SetCookie, GetCookie } from "../../provider/common";

const EstimateGrid = dynamic(() => import("../../components/estimate_detail"), {
  ssr: false,
});

// 전역변수
const axios = require("axios").default;

export default function EstimateDetail() {
  const router = useRouter();
  const { p_es_id } = router.query;

  useEffect(() => {
    verifyUserAuthentication(p_es_id, 1);
  }, []);

  // 관리자 로그인 여부 확인
  // 해당 코드 부재시, 관리자 이외에 견적 정보 노출됨
  const verifyUserAuthentication = async (p_es_id) => {
    const access_token = await GetCookie("ondaPcToken");
    const decodeToken = await decodeTokenParameter(access_token);
    //
    const url = `${process.env.ONDA_API_URL}/api/quotation/authentication`;
    const body = {
      p_es_id: p_es_id,
      member_id: decodeToken.payload.member_id,
    };

    const result = await axios.post(url, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    // 회원 키값과 견적서번호 일치하지 않으면 리스트로 되돌아가기
    if (result.data.status !== 200) {
      router.push("/estimate/lists"); // redirect 대신 router.push 사용
    }
  };

  return (
    <BaseLayout>
      <div className="flex-center">
        <EstimateGrid es_id={p_es_id} />
      </div>
    </BaseLayout>
  );
}
