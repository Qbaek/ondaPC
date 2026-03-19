/* eslint-disable @next/next/no-html-link-for-pages */
import BaseLayout from "../../../components/base_layout_global";
import SellerNav from "../../../components/navi/seller_nav_en";
import PurchaseNav from "../../../components/navi/purchase_nav_en";
import React, { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import { useRouter } from "next/router";
import { GetCookie } from "../../../provider/common";
import { decodeTokenParameter } from "../../../provider/auth";
import dynamic from "next/dynamic";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";

const axios = require("axios").default;

export default function OrderListDetail(props) {
  const router = useRouter();
  const lang = detectLanguage(router);

  const {
    orderData,
    itemData,
    deliveryDatas,
    paymentMethod,
    insertDate,
    paymentDate,
    cancelDate,
    deliveredDate,
    taxAmount,
  } = props;

  return (
    <BaseLayout>
      <SellerNav />
      <div id="purchase-list-admin">
        <PurchaseNav />
      </div>
      <div className="order_detail_contents">
        <div>
          <h3>{getTranslation(lang, "purchaseDeatil")}</h3>
          <table className="order_detail_item_table">
            <colgroup>
              <col width="12%" />
              <col width="12%" />
              <col width="12%" />
              <col width="12%" />
              <col width="12%" />
              <col width="12%" />
              <col width="12%" />
            </colgroup>
            <thead>
              <tr>
                <th>{getTranslation(lang, "orderNumber")}</th>
                <th>{getTranslation(lang, "partnumber")}</th>
                <th>{getTranslation(lang, "marketplaceManufcaturer")}</th>
                <th>{getTranslation(lang, "quantity")} </th>
                <th>{getTranslation(lang, "requestPrice")}</th>
                <th>{getTranslation(lang, "totalPrice")}</th>
                <th>{getTranslation(lang, "currency")}</th>
                <th>{getTranslation(lang, "status")}</th>
              </tr>
            </thead>
            <tbody>
              {itemData.length > 0
                ? itemData.map((e, i) => (
                    <tr key={i}>
                      <td>{orderData.s_od_id}</td>
                      <td>
                        <div>
                          <strong className="order_detail_item_name">
                            {e.partnumber}
                          </strong>
                        </div>
                      </td>
                      <td>
                        <div>
                          <b>{e.manufacturer}</b>
                        </div>
                      </td>
                      <td>
                        {" "}
                        <span>{e.qty}</span>
                      </td>

                      <td>
                        <div>
                          <span className="order_detail_item_unit_price">
                            {Number(e.price_krw).toLocaleString()}
                          </span>
                        </div>
                      </td>
                      <td>{Number(e.price_amount).toLocaleString()}</td>
                      <td>
                        <div>
                          <span>{e.price_currency}</span>
                        </div>
                      </td>
                      {/* 완료되면 상태값으로 표기
                      <td>
                        {e.status === "done"
                          ? getTranslation(lang, "paymentComplete")
                          : ""}
                      </td> */}
                      <td>
                        {e.status === "done"
                          ? getTranslation(lang, e.partnumberstatus)
                          : ""}
                      </td>
                    </tr>
                  ))
                : ""}
            </tbody>
          </table>

          <div className="rfq_body_m">
            {itemData.length > 0
              ? itemData.map((e, i) => (
                  <div className="rfq_body_li" key={i}>
                    <div>
                      <div className="rfq_li_tp">
                        <div className="rfq_li_number">
                          <p>{getTranslation(lang, "orderNumber")}</p>
                          <p
                            style={{
                              color: "#333",
                            }}
                          >
                            {orderData.s_od_id}
                          </p>
                        </div>
                        <div className="rfq_li_od">
                          <p>{getTranslation(lang, "partnumber")}</p>
                          <p
                            style={{
                              color: "#333",
                            }}
                          >
                            {" "}
                            {e.partnumber}
                          </p>
                        </div>
                      </div>
                      <div className="rfq_li_btm">
                        <div className="rfq_li_total">
                          <p>
                            {getTranslation(lang, "marketplaceManufcaturer")}
                          </p>
                          <div
                            style={{
                              color: "#757575",
                            }}
                          >
                            {e.manufacturer}
                          </div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "quantity")}</p>
                          <div>{e.qty}</div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "requestPrice")}</p>
                          <div> {Number(e.price_krw).toLocaleString()}</div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "orderTotal")}</p>
                          <div>{Number(e.price_amount).toLocaleString()}</div>
                        </div>
                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "currency")}</p>
                          <div>{e.price_currency}</div>
                        </div>

                        <div className="rfq_li_date">
                          <p>{getTranslation(lang, "status")}</p>
                          <div>
                            {" "}
                            {e.status === "done"
                              ? getTranslation(lang, e.partnumberstatus)
                              : ""}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              : ""}
          </div>
        </div>
        <div>
          <h3>{getTranslation(lang, "paymentDetail")}</h3>
          <table className="order_detail_item_table">
            <colgroup>
              <col width="25%" />
              <col />
            </colgroup>
            <tbody>
              <tr>
                <th>{getTranslation(lang, "orderTotal")}</th>
                <td className="order_detail_total_price">
                  {Number(orderData.payment_amount).toLocaleString()}
                </td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "orderAmount")}</th>
                <td className="order_detail_total_price">
                  {Number(orderData.order_amount).toLocaleString()}
                </td>
              </tr>
              {/* 한국이 아닌 경우 미노출 한국이 아닌 경우는 부가세가 0  */}
              {Number(taxAmount) > 0 && (
                <tr>
                  <th>{getTranslation(lang, "tax")}</th>
                  <td className="order_detail_total_price">
                    {Number(taxAmount).toLocaleString()}
                  </td>
                </tr>
              )}
              <tr>
                <th>{getTranslation(lang, "shippingCost")}</th>
                <td className="order_detail_total_price">
                  {Number(orderData.shipping_cost).toLocaleString()}
                </td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "currency")}</th>
                <td className="order_detail_total_price">
                  {orderData.price_currency}
                </td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "orderDate")}</th>
                <td>{insertDate}</td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "orderPaymentMethod")}</th>
                <td>{paymentMethod}</td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "paymentDate")}</th>
                <td>{paymentDate}</td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "trackingRegisterDate")}</th>
                <td>{deliveredDate}</td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "deliveryName")}</th>
                <td>
                  {deliveryDatas === undefined
                    ? ""
                    : deliveryDatas.courier_name}
                </td>
              </tr>
              <tr>
                <th>{getTranslation(lang, "trackingNumber")}</th>
                <td>
                  {deliveryDatas === undefined
                    ? ""
                    : deliveryDatas.tracking_number}
                </td>
              </tr>
              {cancelDate ? (
                <tr>
                  <th>{getTranslation(lang, "cancelAmount")}</th>
                  <td className="order_detail_total_price">
                    {Number(orderData.cancel_amount).toLocaleString()}
                  </td>
                </tr>
              ) : null}
              {cancelDate ? (
                <tr>
                  <th>{getTranslation(lang, "cancelDate")}</th>
                  <td>{cancelDate}</td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
        <a href="/en/purchase/order_lists" className="lists_go_back_btn">
          Go Back
        </a>
      </div>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const es_id = context.query.es_id;

  let orderData = null;
  let itemData = [];
  let deliveryDatas = "";
  let paymentMethod = "";
  let insertDate = "";
  let paymentDate = "";
  let cancelDate = "";
  let deliveredDate = "";
  let taxAmount = 0;

  try {
    const url = `${process.env.ONDA_API_URL}/api/order/shoppingOrderDetailsOndaparts?od_id=${es_id}`;
    const res = await axios.get(url, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.data.status === 200 && res.data.data && res.data.data.orderDetail) {
      const order = res.data.data.order;
      orderData = order;
      itemData = res.data.data.orderDetail;
      deliveryDatas =
        res.data.data.delivery === undefined ? "" : res.data.data.delivery;
      paymentMethod = order.payment_method;

      const parseDate = (dateStr) => {
        if (
          dateStr &&
          dateStr !== "0000-00-00 00:00:00" &&
          !isNaN(new Date(dateStr).getTime())
        ) {
          return new Date(dateStr).toLocaleDateString("ko-KR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
          });
        }
        return "";
      };

      insertDate = parseDate(order.inserted_at);
      paymentDate = parseDate(order.payment_at);
      cancelDate = parseDate(order.cancel_at);
      deliveredDate = parseDate(order.delivered_at);
      taxAmount = order.tax_amount;
    }
  } catch (e) {
    // silently fail and return empty props
  }

  return {
    props: {
      orderData,
      itemData,
      deliveryDatas,
      paymentMethod,
      insertDate,
      paymentDate,
      cancelDate,
      deliveredDate,
      taxAmount,
    },
  };
}
