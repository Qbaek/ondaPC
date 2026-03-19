import React, { useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function PaymentPopup() {
  const router = useRouter();
  const {
    mid,
    oid,
    price,
    timestamp,
    mKey,
    use_chkfake,
    signature,
    verification,
    aceept_method,
    buyer_name,
    phone_number,
    email,
    currency,
    good_name,
    language_view,
    payment_type,
  } = router.query;

  useEffect(() => {
    if (window.INIStdPay) {
      const timer = setTimeout(() => {
        window.INIStdPay.pay("pay_form");
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [router.query]);

  return (
    <>
      <Head>
        <title>OnDaParts Payment</title>
        <script
          src={process.env.INICIS_URL + "/stdjs//INIStdPay.js"}
          charSet="UTF-8"
        ></script>
      </Head>

      <form id="pay_form" method="post">
        <input type="hidden" name="version" value="1.0" />
        {/* Card:DirectBank:VBank:HPP 신용카드:계좌이체:무통장입금:휴대폰결제 */}
        <input
          type="hidden"
          name="gopaymethod"
          value={payment_type === "normal" ? "Card" : "DirectBank"}
        />
        <input type="hidden" name="mid" value={mid} />
        <input type="hidden" name="oid" value={oid} />
        <input type="hidden" name="price" value={price} />
        <input type="hidden" name="timestamp" value={timestamp} />
        <input type="hidden" name="currency" value={currency} />
        <input type="hidden" name="goodname" value={good_name} />
        <input type="hidden" name="buyername" value={buyer_name} />
        <input type="hidden" name="buyertel" value={phone_number} />
        <input type="hidden" name="buyeremail" value={email} />
        <input type="hidden" name="use_chkfake" value={use_chkfake} />
        <input type="hidden" name="signature" value={signature} />
        <input type="hidden" name="verification" value={verification} />
        <input type="hidden" name="mKey" value={mKey} />
        <input
          type="hidden"
          name="returnUrl"
          value={process.env.ONDA_PC_URL + "/api/process"}
        />
        <input
          type="hidden"
          name="closeUrl"
          value={
            language_view === "en"
              ? process.env.ONDA_PC_URL + "/api/payment-close-en"
              : process.env.ONDA_PC_URL + "/api/payment-close"
          }
        />
        {/* 일반결제 인지 에스크로인지 구분자 */}
        <input type="hidden" name="acceptmethod" value={aceept_method} />
        <input type="hidden" name="languageView" value={language_view} />
      </form>
    </>
  );
}
