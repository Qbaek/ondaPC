// pages/api/payment-close.js
export default function handler(req, res) {
  const escapedUrl = "/en/cart/view";

  // HTML 응답으로 스크립트 실행
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>페이지 이동</title>
    </head>
    <body>
      <script type='text/javascript'>
        top.location.replace('${escapedUrl}');
      </script>
    </body>
    </html>
  `);
}
