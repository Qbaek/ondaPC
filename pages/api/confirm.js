// pages/api/inicis/process.js

export default async function handler(req, res) {
  const axios = require("axios").default;
  let redirectUrl = "/cart/fail";
  let message = "결제 처리에 실패했습니다.";

  if (req.method === "POST") {
    try {
      if (req.body.ResultCode === "00") {
        const result = await axios.post(
          process.env.ONDA_API_URL + `/api/inicis/confirm`,
          req.body
        );
        if (result.data.status === 200) {
          redirectUrl = "/cart/done";
          message = "구매결정이 완료되었습니다.";
        }
      }
    } catch (error) {
      console.error("에러 발생:", error);
    }
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res
    .status(200)
    .send(`<script>window.location.href='${redirectUrl}';</script>`);
}
