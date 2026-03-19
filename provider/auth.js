import axios from "axios";
import { GetCookie, RemoveCookie, SetToken } from "../provider/common";
import { getReferrer } from "../provider/referrer";
import Swal from "sweetalert2";
import qs from "qs";

const API_URL = process.env.ONDA_API_URL;

export async function authLogin(email, password, isHashed = false) {
  return await axios
    .post(
      API_URL + "/api/auth/ondapartsogin",
      {
        email: email,
        password: password,
        isHashed: isHashed,
      },
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    )
    .then(function (response) {
      //장바구니 숫자
      //견적 숫자 최신화함
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

export async function anonymous() {
  try {
    const req = await axios.post(API_URL + "/api/auth/anonymous");
    return req.data.access_token;
  } catch {
    return undefined;
  }
}

export async function authLogout() {
  await RemoveCookie("ondaPcToken");
  await RemoveCookie("isOndaPartsLogin");
  await RemoveCookie("cartCnt");
  await RemoveCookie("ondapartsData");
  //로그아웃 후 메인으로 페이지 이동 처리
  window.location.replace("/ko");
}

export async function authLogoutEn() {
  await RemoveCookie("ondaPcToken");
  await RemoveCookie("isOndaPartsLogin");
  await RemoveCookie("cartCnt");
  await RemoveCookie("ondapartsData");
  //로그아웃 후 메인으로 페이지 이동 처리
  window.location.replace("/");
}

export async function authLogoutBuyer() {
  await RemoveCookie("ondaPcToken");
  await RemoveCookie("isOndaPartsLogin");
  await RemoveCookie("cartCnt");
  await RemoveCookie("ondapartsData");
  //로그아웃 후 메인으로 페이지 이동 처리
  window.location.replace("/customer/auth/login");
}

export async function socialLoginPop(type) {
  const myUri = window.location.protocol + "//" + window.location.host;
  const callbackUri = myUri + "/auth/callback?type=" + type;
  let socialLoginUrl =
    API_URL + "/api/user/" + type + "_login?redirect_url=" + callbackUri;
  if (type === "kakao") {
    //카카오는 기본 인증 자체적으로 처리해야되서 프론트에서 처리
    socialLoginUrl =
      process.env.KAKAO.API_BASE_ADDR +
      "/oauth/authorize?client_id=" +
      process.env.KAKAO.API_KEY +
      "&redirect_uri=" +
      callbackUri +
      "&response_type=code";
  }
  window.open(
    socialLoginUrl,
    "소셜로그인",
    "width=850, height=600, menubar=no, status=no, toolbar=no"
  );
}

export async function socialLogin(type, code, state) {
  return await axios
    .post(
      API_URL +
        "/api/user/social_login?type=" +
        type +
        "&code=" +
        code +
        "&state=" +
        state,
      {},
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    )
    .then(function (response) {
      //장바구니 숫자
      //견적 숫자 최신화함
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

export async function signUp(email, password, name, company_name) {
  //DB랑 칼럼명을 맞춤
  return await axios
    .post(
      API_URL + "/api/user",
      {
        mb_id: email,
        mb_password: password,
        mb_name: name,
        mb_nick: company_name,
      },
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    )
    .then(function (response) {
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      Swal.fire(
        "가입처리 도중 오류가 발생했습니다. 잠시 후 다시 시도 요청드립니다."
      );
      return;
    });
}

export async function decodeToken() {
  return await axios
    .post(
      API_URL + "/api/auth/decode",
      { token: await GetCookie("ondaPcToken") },
      {
        headers: {
          Authorization: "Bearer " + (await GetCookie("ondaPcToken")),
        },
      }
    )
    .then(function (response) {
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

export async function decodeTokenParameter(parameter) {
  return await axios
    .post(
      API_URL + "/api/auth/decode",
      { token: parameter },
      {
        headers: {
          Authorization: "Bearer " + parameter,
        },
      }
    )
    .then(function (response) {
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

// 접속자 얻는 함수
export async function getUserInfo() {
  return await axios
    .get(API_URL + "/api/user", {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

// 비밀번호찾기 페이지에서 이메일 보내는 함수
export async function sendEmail(email) {
  const userEmail = { email: email };
  return await axios
    .post(API_URL + "/api/partner/resetPassword", userEmail, {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      Swal.fire(response.data.msg).then((result) => {
        if (result.isConfirmed) {
          return true;
        }
      });
    })
    .catch(function (error) {
      console.log(error);
    });
}

export async function sendEmailEnglish(email) {
  const userEmail = { email: email };
  return await axios
    .post(API_URL + "/api/partner/resetPasswordEnglish", userEmail, {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      Swal.fire(response.data.msg).then((result) => {
        if (result.isConfirmed) {
          return true;
        }
      });
    })
    .catch(function (error) {
      console.log(error);
    });
}

export async function sendEmailBuyer(email) {
  const userEmail = { email: email };
  return await axios
    .post(API_URL + "/api/partner/resetPasswordBuyer", userEmail, {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      Swal.fire(response.data.msg).then((result) => {
        if (result.isConfirmed) {
          return true;
        }
      });
    })
    .catch(function (error) {
      console.log(error);
    });
}

export async function sendEmailEnglishBuyer(email) {
  const userEmail = { email: email };
  return await axios
    .post(API_URL + "/api/partner/resetPasswordEnglishBuyer", userEmail, {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      Swal.fire(response.data.msg).then((result) => {
        if (result.isConfirmed) {
          return true;
        }
      });
    })
    .catch(function (error) {
      console.log(error);
    });
}

// 비밀번호찾기 페이지에서 비밀번호 재설정하는 함수
export async function setNewPassword(email, key, password) {
  const data = {
    email: email,
    password: password,
    key: key,
  };
  return await axios
    .patch(API_URL + "/api/user/password", data, {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      if (response.data.status === 200) {
        Swal.fire("비밀번호가 재설정되었습니다!").then((result) => {
          if (result.isConfirmed) {
            window.location.href = "/auth/login";
          }
        });
      } else {
        Swal.fire("비밀번호가 재설정을 실패하였습니다!");
      }
      return;
    })
    .catch(function (error) {
      return error.response.data;
    });
}

export async function kakaoToken(code) {
  const callbackUri =
    window.location.protocol +
    "//" +
    window.location.host +
    "/auth/callback?type=kakao";
  const api_url = process.env.KAKAO.API_BASE_ADDR + "/oauth/token";

  const body = {
    client_id: process.env.KAKAO.API_KEY,
    redirect_uri: encodeURI(callbackUri),
    code: code,
    grant_type: "authorization_code",
  };

  const responseToken = await axios.post(api_url, qs.stringify(body), {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded;charset=utf-8",
    },
  });

  console.log(responseToken.data);
  if (responseToken.status === 200) {
    return responseToken.data;
  } else {
    Swal.fire("카카오 로그인처리중 에러가 발생했습니다. 다시 시도해주세요!!");
  }
}
export async function isMemberCheck() {
  if ((await GetCookie("isOndaPartsLogin")) == 1) {
    return true;
  } else {
    return (window.location.href = `/auth/login?before=${getReferrer()}`);
  }
}

export async function isConfirmPassword() {
  const isConfirmPassword = await GetCookie("isConfirmPassword");
  if (isConfirmPassword === "1") {
    // 인증된 쿠키 삭제
    await RemoveCookie("isConfirmPassword");
    return true;
  } else {
    return false;
  }
}

export async function isGoingToIntro() {
  const isLogin = Number(await GetCookie("isOndaPartsLogin"));
  if (isLogin === 1) {
    return true;
  } else {
    return (window.location.href = `/`);
  }
}

export async function isLoginCheck() {
  const isLogin = Number(await GetCookie("isOndaPartsLogin"));
  if (isLogin === 1) {
    return true;
  } else {
    return false;
  }
}

export async function forceLogin(email_id) {
  return await axios
    .post(process.env.PANDA_API_URL + "/api/auth/admin", {
      mb_id: email_id,
    })
    .then((res) => {
      return res.data.access_token;
    });
}

export const changeReadUpdate = async (notiId) => {
  let readUrl = process.env.ONDA_API_URL + "/api/noti";
  let readBody = {
    noti_id: notiId,
    noti_status: "read",
    noti_status_kr: "읽음",
  };
  try {
    await axios.patch(readUrl, readBody, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
  } catch (error) {
    console.error("알림 읽음 처리 실패", error);
  }
};

// 승인된 쿠키 토큰 얻는 함수
export async function getApprovedAccessToken() {
  return await axios
    .get(API_URL + "/api/partner/approvedMemberCheck", {
      headers: { Authorization: "Bearer " + (await GetCookie("ondaPcToken")) },
    })
    .then(function (response) {
      // handle success
      return response.data;
    })
    .catch(function (error) {
      // handle error
      return error.response.data;
    });
}

export const changeRead = async (link, notiId, router) => {
  changeReadUpdate(notiId);
  // 승인 페이지로 이동하는 경우에는 쿠키 값을 변경한다. 이미 변경되었으면 변경하지 않는다.
  if (link === "/en/mypage/company" || link === "/mypage/company") {
    const res = await getApprovedAccessToken();
    if (res.status === 200 && res.access_token !== null) {
      SetToken(res.access_token);
    }
  }

  if (router.asPath.split("?")[0] === link.split("?")[0]) {
    // 경로(pathname)는 같고 쿼리(query)가 다를 수도 있으니
    if (router.asPath !== link) {
      // 쿼리가 다르면 replace 후 reload
      await router.replace(link);
    }
    window.location.reload();
  } else {
    // 경로가 다르면 push
    await router.push(link);
  }
};
