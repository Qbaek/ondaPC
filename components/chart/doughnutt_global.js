import { useEffect, useState } from "react";
import { Chart } from "chart.js";
import { decodeToken } from "../../provider/auth";
import { GetCookie } from "../../provider/common";
import style from "../../styles/Home.module.css";
const axios = require("axios").default;

function DoughnutChart() {
  const [orderData, setOrderData] = useState(null);
  const [notreplyData, setNotReplyData] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      const token = await GetCookie("ondaPcToken");
      const tokenInfo = await decodeToken(token);
      const orderInfoId = tokenInfo.payload.company_id;

      let dashboardURL =
        process.env.ONDA_API_URL + "/api/dashboard/hitrate/" + orderInfoId;
      const res = await axios.get(dashboardURL);
      setOrderData(res.data.data.orderRate);
      setNotReplyData(res.data.data.quoteRate);
    };

    loadData();
  }, []);

  useEffect(() => {
    if (notreplyData != null || orderData != null) {
      var ctx = document.getElementById("myChart").getContext("2d");
      var myChart = new Chart(ctx, {
        type: "doughnut",
        data: {
          labels: ["Orders", "Quotes"],
          datasets: [
            {
              data: [orderData, notreplyData],
              borderColor: ["rgb(255, 99, 132)", "rgb(75, 192, 192)"],
              backgroundColor: ["rgb(255, 99, 132)", "rgb(75, 192, 192 )"],
              borderWidth: 2,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: {
            xAxes: [
              {
                display: true,
              },
            ],
            yAxes: [
              {
                display: true,
                ticks: {
                  beginAtZero: true,
                },
              },
            ],
          },
          tooltips: {
            callbacks: {
              label: function (tooltipItem, data) {
                var dataset = data.datasets[tooltipItem.datasetIndex];
                var currentValue = dataset.data[tooltipItem.index];
                var currentLable = data.labels[tooltipItem.index];

                return currentLable + ":" + currentValue + "%";
              },
            },
          },
        },
      });
    }
  }, [orderData, notreplyData]);

  return (
    <>
      {/* Doughnut chart */}
      <div className={style.earning_chart}>
        <canvas id="myChart"></canvas>
      </div>
    </>
  );
}

export default DoughnutChart;
