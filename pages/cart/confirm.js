import React, { useEffect } from "react";
import { useRouter } from "next/router";
import Head from "next/head";

export default function PaymentPopup() {
  const router = useRouter();
  const { mid, tid, timestamp, mKey, aceept_method } = router.query;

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
        <title>이니시스 구매 결정</title>
        <script
          src={process.env.INICIS_URL + "/stdjs/INIStdPay_escrow_conf.js"}
          charSet="UTF-8"
        ></script>
      </Head>

      <form id="pay_form" method="post">
        <input type="hidden" name="version" value="1.0" />
        <input type="hidden" name="mid" value={mid} />
        <input type="hidden" name="tid" value={tid} />
        <input type="hidden" name="timestamp" value={timestamp} />
        <input type="hidden" name="mKey" value={mKey} />
        <input type="hidden" name="currency" value="WON" />
        <input
          type="hidden"
          name="returnUrl"
          value={process.env.ONDA_PC_URL + "/api/confirm"}
        />
        <input
          type="hidden"
          name="closeUrl"
          value={process.env.ONDA_PC_URL + "/api/payment-close"}
        />
        {/* 일반결제 인지 에스크로인지 구분자 */}
        <input type="hidden" name="acceptmethod" value={aceept_method} />
      </form>
    </>
  );
}
