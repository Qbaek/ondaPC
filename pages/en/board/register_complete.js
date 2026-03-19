/* eslint-disable @next/next/no-html-link-for-pages */
import { Box, Input, Link, Flex, Button } from "@chakra-ui/react";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import BaseLayout from "../../../components/base_layout_global";
import { GetCookie } from "../../../provider/common";
import $ from "jquery";
import Swal from "sweetalert2";

export default function RegisterComplete() {
  const [data, setData] = useState([]);
  const [member, setMember] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const getMemberCompanyUrl =
      process.env.ONDA_API_URL + "/api/partner/submitEmployeeApplication";
    const axios = require("axios").default;
    const res = await axios.get(getMemberCompanyUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    setData(res.data.company);
    setMember(res.data.member);
  };
  return (
    <BaseLayout>
      <Box className="register_page">
        <div className="clear_page">
          <h1>Sign-up Complete</h1>
          <div className="clear_form">
            <div className="clear_tp">
              <div className="clear_tp_lft">
                <strong>
                  {data.name?.trim() ||
                    "Please enter your company information."}
                </strong>
                <p>
                  <i className="xi-marker-plus"></i>{" "}
                  {data.country_name?.trim() ||
                    "Please enter your country information."}
                </p>
              </div>
              <div className="clear_tp_rt">
                <i className="xi-network-company"></i>
              </div>
            </div>
            <div className="clear_btm">
              <strong>{member.name}</strong>
            </div>
            <div className="clear_email">{member.email_id}</div>
          </div>
          <div className="clear_go_to_verify">
            <a href="/en/mypage/company">
              <i className="xi-pen-o"></i>Become a Verified Supplier
            </a>
          </div>

          <div className="clear_go_to_home">
            <a href="/en/purchase/create">Get Started</a>
          </div>
        </div>
      </Box>
    </BaseLayout>
  );
}
