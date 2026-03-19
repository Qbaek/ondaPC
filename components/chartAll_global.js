import DoughnutChart from "../components/chart/doughnutt_global";
import FilledLineChart from "../components/chart/filledlinechart_global";
import style from "../styles/Home.module.css";
import $ from "jquery";

export default function ChartAll() {
  const onClickMonth = () => {
    $("#monthLineChart").show();
    $("#annualLineChart").hide();
  };
  const onClickAnnual = () => {
    $("#monthLineChart").hide();
    $("#annualLineChart").show();
  };

  return (
    <div className={style.main_md}>
      <div className={style.main_lft}>
        <div style={{ display: "flex", width: "100%" }}>
          <h3>Transaction Amount (this year)</h3>
          <button onClick={onClickMonth}>MLY</button>
          <button onClick={onClickAnnual}>YRLY</button>
        </div>

        <div className={style.chart_frame}>
          <FilledLineChart />
        </div>
      </div>
      <div className={style.main_rt}>
        <h3>Hit Rate</h3>

        <div className={style.chart_frame}>
          <DoughnutChart />
        </div>
      </div>
    </div>
  );
}
