/* eslint-disable @next/next/no-html-link-for-pages */
import { Link, Box } from "@chakra-ui/react";
import IndexLayout from "../../components/index_layout_english";

import React, { useState, useEffect } from "react";
import style from "../../styles/Home.module.css";

export default function englishHome() {
  const applySales = () => {
    window.open("https://pandaparts.co.kr/board/register", "_blank");
  };
  const questionInventory = () => {
    window.open(
      "https://pandaparts.co.kr/estimate/request?type=manual",
      "_blank"
    );
  };

  return (
    <IndexLayout>
      <div className={style.main_content}>
        <section className={style.main_1st_global}>
          <article className={style.main_vid}>
            <video autoPlay loop muted>
              <source src="/video/onda_vid.mp4" />
            </video>
          </article>
          <article className={style.main_title}>
            <div className={style.main_center}>
              <h1>Electronic Parts Online Sourcing Solutions</h1>
              <p>
                Ondaparts helps businesses effectively <br />& safely source
                electronic components from global markets.
              </p>{" "}
              <br />
              <div className={style.main_1st_global_btn}>
                <a href="/">
                  <i className="xi-globus"></i>KO
                </a>
                <a href="/en/auth/login">
                  <i className="xi-log-in"></i>Sign In
                </a>
              </div>
            </div>
          </article>
          <div className={style.main_vid_bg}></div>
        </section>
      </div>
    </IndexLayout>
  );
}
