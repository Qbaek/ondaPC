import {
  Box,
  Text,
  Link,
  Image,
  withDefaultColorScheme,
} from "@chakra-ui/react";
import Route from "./common/route";

// ========== 데이터 함수들 ===========

export const description = (data) => {
  let _manufacturer = data.manufacturer;
  let _description = data.description;
  let _pn = data.pn;
  return (
    <Text fontSize="12px" color="gray">
      {_manufacturer === ""
        ? `${_pn}--${_description}`
        : _pn === ""
        ? `${_manufacturer}--${_description}`
        : _description}
    </Text>
  );
};

export const goto = (pics, data) => {
  if (pics.source === "partner") {
    return (
      <Route
        text="컴바인 견적문의"
        backgroundColor="orange"
        classProp={"search-list_provider__goto-ask flex-center"}
        href={`/estimate/request?type=manual&it_name=${data.pn}&manufacturer=${data.manufacturer}&stock=${pics.stock}`}
      />
    );
  } else if (Number(pics.stock) === 0 || Number(pics.price) === 0) {
    return (
      <Route
        text="컴바인 견적문의"
        backgroundColor="orange"
        classProp={"search-list_provider__goto-ask flex-center"}
        href={`/estimate/request?type=manual&it_name=${data.pn}&manufacturer=${data.manufacturer}`}
      />
    );
  } else if (pics.source === "pandaparts") {
    return (
      <Route
        text="구매하러가기"
        classProp={"search-list_provider__goto flex-center"}
        href={`/parts/view/ON${pics.stock_no}`}
      />
    );
  } else {
    return (
      <Route
        text="구매하러가기"
        classProp={"search-list_provider__goto flex-center"}
        href={`/parts/view/PD${pics.stock_no}`}
      />
    );
  }
};
export const period = (data) => {
  if (data.recent_period + data.add_days !== 0) {
    return (
      <>
        <Text>
          {data.recent_period}~{data.recent_period + data.add_days}일
        </Text>
        <Text className="search-list_export">국내출고 예정</Text>
      </>
    );
  } else {
    return (
      <Text textAlign="center" width="50px">
        미정
      </Text>
    );
  }
};

export const logo = (data) => {
  let logo_url = "";
  let width = "";
  switch (data.source) {
    case "mouser":
      logo_url = "/images/brand/mouser.png";
      break;
    case "digikey":
      logo_url = "/images/brand/dk.png";
      break;
    case "arrow":
      logo_url = "/images/brand/arrow.png";
      break;
    case "verical":
      logo_url = "/images/brand/veri.png";
      break;
    case "onechip":
      logo_url = "/images/brand/one.png";
      break;
    case "dfrobot":
      logo_url = "/images/brand/df.png";
      break;
    case "seeed":
      logo_url = "/images/brand/see.png";
      break;
    case "pandaparts":
      logo_url = "/images/brand/logo_pandaparts.png";
      break;
    case "future":
      logo_url = "/images/brand/alliance.png";
      break;
    case "corestaff":
      logo_url = "/images/brand/alliance.png";
      break;
    case "pei":
      logo_url = "/images/brand/alliance.png";
      break;
    case "partner":
      logo_url = "/images/brand/logo_partner.png";
      break;
    default:
      logo_url = "/images/no_img.png";
      break;
  }
  return (
    <>
      {data.source === "partner" || data.source === "pandaparts" ? (
        <Image width="95%" src={logo_url} />
      ) : (
        <Image width="50px" src={logo_url} />
      )}
    </>
  );
};
