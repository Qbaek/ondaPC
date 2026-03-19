// components/GoogleLoginButton.jsx
import { Button } from "@chakra-ui/react";
import { useState } from "react";
import Swal from "sweetalert2";
import { SetToken, SetCookie } from "../../provider/common";
import { decodeTokenParameter } from "../../provider/auth";

export default function GoogleLoginButton({ onSuccess, language }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);

    // 팝업창 띄우기전에 현재 가입 여부 확인할 것
    // 팝업 창으로 Google 로그인
    const popup = window.open(
      process.env.ONDA_API_URL + "/api/auth/google",
      "google-login",
      "width=500,height=600,scrollbars=yes,resizable=yes,left=" +
        (window.screen.width / 2 - 250) +
        ",top=" +
        (window.screen.height / 2 - 300)
    );

    // 팝업에서 메시지 받기
    const handleMessage = async (event) => {
      if (event.data.success) {
        if (event.data.accountType === "general") {
          if (language === "ko") {
            Swal.fire("이미 회원으로 가입된 계정입니다. 로그인해주세요.");

            if (window.location.pathname !== "/auth/login") {
              window.location.replace("/auth/login?email=" + event.data.email);
            }
          } else {
            Swal.fire("This account is already registered. Please log in.");
            // 현재 URL 이 /en/auth/login 이 아닌 경우에만
            if (window.location.pathname !== "/en/auth/login") {
              window.location.replace(
                "/en/auth/login?email=" + event.data.email
              );
            }
          }
          popup.close();
          return;
        }
        try {
          // 토큰 저장
          await SetToken(event.data.accessToken);
          await SetCookie("isOndaPartsLogin", 1);
          const result = await decodeTokenParameter(event.data.accessToken);
          const userData = {
            username: result.payload.name,
            companyname: result.payload.company_name,
          };

          await SetCookie("ondapartsData", JSON.stringify(userData));
          // 팝업 닫기
          popup.close();

          if (language === "ko") {
            // 최초 회원 가입시
            if (event.data.accountType === "sns-new") {
              window.location.replace("/board/register_complete");
            }
            // 기존 회원 중복 가입시
            if (event.data.accountType === "sns-existing") {
              window.location.replace("/dashboard");
            }
          } else {
            // 최초 회원 가입시
            if (event.data.accountType === "sns-new") {
              window.location.replace("/en/board/register_complete");
            }
            // 기존 회원 중복 가입시
            if (event.data.accountType === "sns-existing") {
              window.location.replace("/en/dashboard");
            }
          }

          return;
        } catch (error) {
          console.error("토큰 저장 오류:", error);
        }
      } else {
        console.error("회원가입 실패");
      }

      setIsLoading(false);
      window.removeEventListener("message", handleMessage);
    };

    window.addEventListener("message", handleMessage);

    // 팝업이 닫혔는지 체크 (사용자가 직접 닫은 경우)
    const checkClosed = setInterval(() => {
      if (popup.closed) {
        setIsLoading(false);
        clearInterval(checkClosed);
        window.removeEventListener("message", handleMessage);
      }
    }, 1000);
  };

  return (
    <Button
      onClick={handleGoogleLogin}
      disabled={isLoading}
      colorScheme="blue"
      variant="outline"
      size="lg"
      width="100%"
      maxWidth="400px"
      leftIcon={
        <svg width="18" height="18" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
      }
    >
      {isLoading
        ? language === "en"
          ? "Logging in..."
          : "로그인 중..."
        : language === "en"
        ? "Sign in with Google"
        : "구글 계정으로 로그인"}
    </Button>
  );
}
