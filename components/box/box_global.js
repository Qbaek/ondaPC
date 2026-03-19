import React, { useState, useEffect } from "react";
import { decodeToken } from "../../provider/auth";
import { GetCookie } from "../../provider/common";

import style from "../../styles/Home.module.css";
const axios = require("axios").default;

export default function BoxIndicator() {
  const [data, setData] = useState("");

  const [totalSumOrder, setTotalSumOrder] = useState("");
  const [totalLastMonthlySumOrder, setTotalLastMonthlySumOrder] = useState("");

  const [totalYearlyOrder, setTotalYearlyOrder] = useState("");
  const [totalLastYealrySumOrder, setTotalLastYealrySumOrder] = useState("");

  const [totalCountOrder, setTotalCountOrder] = useState("");
  const [todayCountOrder, setTodayCountOrder] = useState("");

  const [totalCountReply, setTotalCountReply] = useState("");
  const [totalCountTodayReply, setTodayCountReply] = useState("");

  const [totalCount, setTotalCount] = useState("");
  const [todayCount, setTodayCount] = useState("");

  const loadData = async () => {
    const token = await GetCookie("ondaPcToken");
    const tokenInfo = await decodeToken(token);
    const orderInfoId = tokenInfo.payload.company_id;
    const URLDashboard =
      process.env.ONDA_API_URL + "/api/dashboard/partner/" + orderInfoId;

    await axios.get(URLDashboard).then((res) => {
      setData(res.data.data);

      setTotalCount(res.data.data.totalCount);
      setTodayCount(res.data.data.todayCount);

      setTotalCountReply(res.data.data.totalCountReply);
      setTodayCountReply(res.data.data.todayCountReply);

      setTotalCountOrder(res.data.data.totalCountOrder);
      setTodayCountOrder(res.data.data.todayCountOrder);

      setTotalSumOrder(res.data.data.totalSumOrder);
      setTotalLastMonthlySumOrder(res.data.data.totalLastMonthlySumOrder);

      setTotalYearlyOrder(res.data.data.totalYearlyOrder);
      setTotalLastYealrySumOrder(res.data.data.totalLastYealrySumOrder);
    });
  };

  useEffect(() => {
    loadData();
  }, []);

  if (data) {
    return (
      <div className={style.main_tp}>
        <div className={style.bx_indicator}>
          <h4>
            <a
              href="/en/purchase/lists?type=p_es_id&keyword=&page=1&quotationStatus=all"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              RFQs
            </a>
          </h4>
          <p>{totalCount}</p>
          <p>{todayCount}</p>
          <p>Today's RFQs</p>
          <span>This Month</span>
        </div>
        <div className={style.bx_indicator}>
          <h4>
            <a
              href="/en/quotation/quotation_reply_list_en"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Quotes
            </a>
          </h4>
          <p>{totalCountReply}</p>
          <p>{totalCountTodayReply}</p>
          <p>Today's Quotes</p>
          <span>This Month</span>
        </div>
        <div className={style.bx_indicator}>
          <h4>
            <a
              href="/en/order/order_admin_en"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none", color: "inherit" }}
            >
              Orders
            </a>
          </h4>
          <p>{totalCountOrder}</p>
          <p>{todayCountOrder}</p>
          <p>Today's Orders</p>
          <span>This Month</span>
        </div>
        <div className={style.bx_indicator}>
          <h4>Transaction Amount </h4>
          <p>{totalSumOrder}</p>
          <p>{totalLastMonthlySumOrder}</p>
          <p>Previous month</p>
          <span>This Month</span>
        </div>
        <div className={style.bx_indicator}>
          <h4>Transaction Amount</h4>
          <p>{totalYearlyOrder}</p>
          <p>{totalLastYealrySumOrder}</p>
          <p>Pervious year</p>
          <span>This Year</span>
        </div>
      </div>
    );
  } else {
    return <></>;
  }
}
