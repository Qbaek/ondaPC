import { Link, Box } from "@chakra-ui/react";
import IndexLayout from "../../components/base_layout_global";
import BoxIndicator from "../../components/box/box_global";
import ChartAll from "../../components/chartAll_global";
import GetCookie from "../../provider/common";
import { isMemberCheck, isGoingToIntro } from "../../provider/auth";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";

import style from "../../styles/Home.module.css";

export default function Home() {
  //페이지 로딩시 데이터 반영
  useEffect(() => {
    isGoingToIntro();
  }, []);

  return (
    <IndexLayout>
      <div className={style.main_container}>
        <BoxIndicator />
        <ChartAll />
      </div>
    </IndexLayout>
  );
}
