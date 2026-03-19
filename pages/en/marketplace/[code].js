/* eslint-disable @next/next/no-html-link-for-pages */
import BaseLayout from "../../../components/base_layout_global";
import Head from "next/head";
import {
  Box,
  Text,
  Link,
  Tab,
  TabPanel,
  Tabs,
  TabList,
  TabPanels,
  Button,
  Image,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Flex,
  VStack,
  Heading,
  LinkBox,
  Stack,
  Badge,
  Center,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
} from "@chakra-ui/react";
import { check_vat, remove_comma } from "../../../provider/common";

import { GetCookie, lifecycle } from "../../../provider/common";
import { isMemberCheck, isLoginCheck } from "../../../provider/auth";
import React, { useState, useEffect } from "react";
import { useRecoilState } from "recoil";
import { Swiper, SwiperSlide } from "swiper/react";
import SwiperCore, {
  Autoplay,
  Pagination,
  Navigation,
  EffectFade,
} from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import "swiper/css/effect-fade";
SwiperCore.use([Autoplay, Pagination, Navigation, EffectFade]);
import { cartCntState } from "../../../atoms/state";
import { NextSeo } from "next-seo";
import {
  detectLanguage,
  getTranslation,
} from "../../../components/common/translations";
import { useRouter } from "next/router";
import sorter from "sort-nested-json";

// 전역변수
const axios = require("axios").default;

function PartView({ data }) {
  const router = useRouter();
  const lang = detectLanguage(router);
  const [item_data, setItem_data] = useState(data);
  const [item_code, setItem_code] = useState(data.code);
  const [item_info, setItem_info] = useState(data.info);
  const [it_id, setIt_id] = useState(data.info.it_id);
  const [it_name, setIt_name] = useState(data.info.it_name);
  const [dc, setDc] = useState(data.info.dc);
  const [leadtime, setLeadtime] = useState(data.info.leadtime);
  const [sku, setSku] = useState(data.info.it_8);
  const [it_maker, setIt_maker] = useState(data.source);
  const [it_basic, setIt_basic] = useState(data.info.it_basic);
  const [origin_pn, setOrigin_pn] = useState(data.sku);
  const [packaging, setPackaging] = useState(data.info.packaging);
  const [max_qty, setMax_qty] = useState(data.info.it_stock_qty);
  const [min_qty, setMin_qty] = useState(data.info.moq);
  const [multiple, setMultiple] = useState(1);
  const [total_qty, setTotal_qty] = useState(data.info.moq);
  const [prices, setPrices] = useState(data.prices);

  const [unit_price, setUnit_price] = useState(data.info.it_price);

  const [is_stock, setIs_stock] = useState(data.info.is_stock);
  const [url, setUrl] = useState(data.info.is_stock);
  const [manufacturer_str, setManufacturer_str] = useState(
    data.manufacturer_str
  );
  const [manufacturer, setManufacturer] = useState(data.manufacturer);
  const [big_category, setBig_category] = useState("");
  const [mid_category, setMid_category] = useState("");
  const [small_category, setSmall_category] = useState("");

  const [total_price, setTotal_price] = useState(0);
  const [total_price_vat, setTotal_price_vat] = useState(0);
  const [info, setInfo] = useState(data.info);
  const [code, setCode] = useState(data.code);
  const [cartCnt, setCartCnt] = useRecoilState(cartCntState);
  const [lifeCycle] = useState(data.info.it_4_subj);

  const [changeImg, setChangeImg] = useState("img1");
  const [it_brand, setItBrand] = useState(data.info.it_brand);

  useEffect(() => {
    setUrl(window.location.href);
    setCode(data.code);
    // 가격 데이터가 있을때만 반영 하도록 변경
    if (data.prices.length > 0) {
      const priceLastIdx = data.prices.length - 1;
      if (data.info.unit_no === null) {
        setMultiple(1);
      } else {
        setMultiple(data.info.unit_no);
      }
      // 기본 단가 반영 (회원가와 비회원가 상관없음)
      setUnit_price(remove_comma(data.prices[priceLastIdx].Price));
    } else {
      setMultiple(1);
      setUnit_price(0);
    }

    if (data.info.unit_no === null) {
      setMultiple(1);
    } else {
      setMultiple(data.info.unit_no);
    }
    // setUnit_price(55550);

    //setUnit_price(remove_comma(data.prices[priceLastIdx].Price));

    //전체 금액 구하기
    // category 담기
    // 카테고리 값이 없을 수도 있음
    if (data.category[2]) {
      setBig_category(data.category[2].name);
    }
    if (data.category[1]) {
      setMid_category(data.category[1].name);
    }
    if (data.category[0]) {
      setSmall_category(data.category[0].name);
    }
  }, []);

  // 결제
  // 견적바구니 추가
  async function AddQuoteCart(it_id, total_qty, it_maker, it_brand, it_name) {
    // SNS 회원가입인 경우 회사정보가 제대로 입력되었는지 체크 한다.
    const getMemberCompanyUrl =
      process.env.ONDA_API_URL + "/api/partner/submitEmployeeApplication";
    const res = await axios.get(getMemberCompanyUrl, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });
    const company = res.data.company;
    if (!company.country_code) {
      alert(getTranslation(lang, "quotationRequestCheckSNS"));
      window.location.href =
        lang === "en" ? `/en/mypage/company` : `/mypage/company`;
      return;
    }

    //견적바구니 쿠키값이 있는지 체크하기
    const data = [
      {
        it_id: it_id,
        it_brand: it_brand,
        it_name: it_name,
        it_maker: it_maker,
        qty: Number(total_qty),
      },
    ];

    goOrder(data);

    // 구매수량과 구매단위 일치 불일치 공식
    // 구매수량과 구매단위이 불일치할 때
    // if (data.quantity % multiple != 0) {
    //   // 구매수량을 구매단위로 나눴을 때 나머지가 있는 상태일 때
    //   alert("구매단위에 벗어나는 수량입니다.");
    //   // 구매수량과 구매단위가 일치할 때
    // } else if (data.quantity % multiple === 0) {
    //   goOrder(data);
    //   return;
    // }
  }

  const goOrder = async (data) => {
    let token;
    // token은 비회원, ondaPcToken 으로 회원
    const ondaPcToekn = await GetCookie("ondaPcToken");
    if (ondaPcToekn === undefined) {
      token = await GetCookie("token");
    } else {
      token = ondaPcToekn;
    }

    // 구매수량을 구매단위로 나눴을 때 나머지가 없는 상태일 때
    const res = await axios.post(
      // process.env.PANDA_API_URL + "/api/mall/insertQuoteLists",
      process.env.ONDA_API_URL + "/api/quotebasket/ondaparts",
      data,
      {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ` + token,
        },
      }
    );
    // [TODO] 장바구니 세는것은 추후에 다시 구현해야함
    // setCartCnt(await GetCartCnt());
    // 견적바구니에 저장
    if (res.status === 201) {
      var result = window.confirm(getTranslation(lang, "marketplaceQuestion"));
      // 견적바구니에 이동
      if (result) {
        window.location.href = "/en/cart/quote_cart";
      }
      // 최대 구매수량을 초과했을 때 발생
    } else {
      alert(getTranslation(lang, "marketplaceQuestionError") + res.data.msg);
    }
  };

  const handleChange = (value) => {
    set_total_price(value);
  };

  const set_total_price = async (qty) => {
    //수량별 단가 계산
    // let unit_price = 0;
    let total_price = 0;
    let i = 0;
    if (prices.length > 0) {
      //우선 수량 낮은 순으로 정렬
      const ordered = sorter.sort(prices).asc("Quantity");
      ordered.forEach((element) => {
        if (qty >= element.Quantity) {
          // 회원가 비회원가 관계 없이 회원가로 통일
          unit_price = remove_comma(element.Price);
        }
      });
    } else {
      setUnit_price(0);
    }
    total_price = unit_price * qty;

    setTotal_price(total_price);
    setTotal_price_vat(total_price + check_vat(total_price));
    setTotal_qty(qty);
  };

  // 패키지(data.info.packaging)이 null 혹은 공백값일 때 N/A 넣기
  const isNullPacakageCheck = (value) => {
    const blank_pattern = /^\s+|\s+$/g;
    // 패키지 값이 null일 때
    if (value == null) {
      return "N/A";
    }
    // 패키지 값이 공백일 때
    if (value.replace(blank_pattern, "") == "") {
      return "N/A";
    }
    // 패키지 값이 그 외일 때
    return value;
  };

  const changeImgNow = async (e) => {
    setChangeImg(e.target.value);
  };
  return (
    <>
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              image: [
                item_info.it_img1 === null
                  ? process.env.PANDA_LIVE_URL + "/images/no_img_eng.png"
                  : item_info.it_img1,
              ],
              "@context": "http://schema.org",
              "@type": "Product",
              description: `${manufacturer_str} 대리점 판매점 구매대행, 전자부품 설명:${item_info.it_basic}`,
              name: `[${manufacturer}]${it_name}`,
              manufacturer: manufacturer,
              sku: code,
              mpn: it_name,
              brand: manufacturer,
              review: {
                "@type": "Review",
                reviewRating: {
                  "@type": "Rating",
                  ratingValue: 4,
                  bestRating: 5,
                },
                author: {
                  "@type": "Person",
                  name: "Panadaparts",
                },
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: 4.4,
                reviewCount: 89,
              },
              offers: {
                "@type": "Offer",
                availability: "http://schema.org/InStock",
                price: `${Math.trunc(
                  10000
                  // prices[prices.length - 1].price_before /
                  //   prices[prices.length - 1].Quantity
                )}`,
                priceValidUntil: "2030-12-31",
                priceCurrency: "KRW",
                url: process.env.PANDA_LIVE_URL + "/parts/inventory/" + code,
                inventoryLevel: item_info.qty,
                seller: {
                  "@type": "Organization",
                  name: "파츠고(판다파츠)",
                },
                hasMerchantReturnPolicy: {
                  "@type": "MerchantReturnPolicy",
                  applicableCountry: "KR",
                  returnPolicyCategory:
                    "https://schema.org/MerchantReturnFiniteReturnWindow",
                  merchantReturnDays: 14,
                  returnFees: "https://schema.org/FreeReturn",
                  returnMethod: "https://schema.org/ReturnByMail",
                },
                shippingDetails: {
                  "@type": "OfferShippingDetails",
                  shippingRate: {
                    "@type": "MonetaryAmount",
                    value: 3000,
                    currency: "KRW",
                  },
                  shippingDestination: {
                    "@type": "DefinedRegion",
                    addressCountry: "KR",
                  },
                  shippingService: "로젠택배",
                  deliveryTime: {
                    "@type": "ShippingDeliveryTime",
                    handlingTime: {
                      "@type": "QuantitativeValue",
                      minValue: 0,
                      maxValue: 1,
                      unitCode: "DAY",
                    },
                    transitTime: {
                      "@type": "QuantitativeValue",
                      minValue: 1,
                      maxValue: 3,
                      unitCode: "DAY",
                    },
                  },
                },
              },
            }),
          }}
        />
      </Head>

      <NextSeo
        title={it_name + ""}
        description={
          manufacturer_str !== ""
            ? it_name + manufacturer_str + " - " + it_basic
            : it_name + manufacturer + " - " + it_basic
        }
        canonical={process.env.PANDA_LIVE_URL + "/parts/inventory/" + code}
        openGraph={{
          url: process.env.PANDA_LIVE_URL + "/parts/inventory/" + code,
          title: it_name + " " + manufacturer,
          description: it_basic,
        }}
      />

      <BaseLayout>
        <div className="market_goods_detail">
          <Breadcrumb className="goods_title_wrap">
            <BreadcrumbItem>
              <p>Marketplace</p>
              <em>{">"}</em>
              <BreadcrumbLink href="#">{it_name}</BreadcrumbLink>
            </BreadcrumbItem>
          </Breadcrumb>

          <div className="goods_info_wrap">
            <div>
              <div className="goods_info_img">
                {changeImg === "img1" ? (
                  <Image
                    bg=""
                    w="100%"
                    h="auto"
                    p={4}
                    color="white"
                    borderColor="gray.200"
                    alt="parts_img"
                    src={
                      item_info.it_img1 !== null &&
                      item_info.it_img1.indexOf("https") !== -1
                        ? item_info.it_img1
                        : "/images/no_img_eng.png"
                    }
                  />
                ) : changeImg === "img2" ? (
                  <Image
                    bg=""
                    w="100%"
                    h="auto"
                    p={4}
                    color="white"
                    borderColor="gray.200"
                    alt="parts_img"
                    src={
                      item_info.it_img2 !== null &&
                      item_info.it_img2.indexOf("https") !== -1
                        ? item_info.it_img2
                        : "/images/no_img_eng.png"
                    }
                  />
                ) : changeImg === "img3" ? (
                  <Image
                    bg=""
                    w="100%"
                    h="auto"
                    p={4}
                    color="white"
                    borderColor="gray.200"
                    alt="parts_img"
                    src={
                      item_info.it_img3 !== null &&
                      item_info.it_img3.indexOf("https") !== -1
                        ? item_info.it_img3
                        : "/images/no_img_eng.png"
                    }
                  />
                ) : changeImg === "img4" ? (
                  <Image
                    bg=""
                    w="100%"
                    h="auto"
                    p={4}
                    color="white"
                    borderColor="gray.200"
                    alt="parts_img"
                    src={
                      item_info.it_img4 !== null &&
                      item_info.it_img4.indexOf("https") !== -1
                        ? item_info.it_img4
                        : "/images/no_img_eng.png"
                    }
                  />
                ) : changeImg === "img5" ? (
                  <Image
                    bg=""
                    w="100%"
                    h="auto"
                    p={4}
                    color="white"
                    borderColor="gray.200"
                    alt="parts_img"
                    src={
                      item_info.it_img5 !== null &&
                      item_info.it_img5.indexOf("https") !== -1
                        ? item_info.it_img5
                        : "/images/no_img_eng.png"
                    }
                  />
                ) : (
                  ""
                )}
              </div>

              {data.info.it_img1 === null &&
              data.info.it_img2 === null &&
              data.info.it_img3 === null &&
              data.info.it_img4 === null &&
              data.info.it_img5 === null ? (
                ""
              ) : (
                <Box className="category_view_list">
                  <Swiper spaceBetween={10} slidesPerView={3} navigation={true}>
                    {data.info.it_img1 != null ? (
                      <SwiperSlide>
                        <button
                          value="img1"
                          style={{
                            backgroundImage: `url("${data.info.it_img1}")`,
                          }}
                          onClick={changeImgNow}
                        ></button>
                      </SwiperSlide>
                    ) : (
                      ""
                    )}
                    {data.info.it_img2 != null ? (
                      <SwiperSlide>
                        <button
                          value="img2"
                          style={{
                            backgroundImage: `url("${data.info.it_img2}")`,
                          }}
                          onClick={changeImgNow}
                        ></button>
                      </SwiperSlide>
                    ) : (
                      ""
                    )}
                    {data.info.it_img3 != null ? (
                      <SwiperSlide>
                        <button
                          value="img3"
                          style={{
                            backgroundImage: `url("${data.info.it_img3}")`,
                          }}
                          onClick={changeImgNow}
                        ></button>
                      </SwiperSlide>
                    ) : (
                      ""
                    )}
                    {data.info.it_img4 != null ? (
                      <SwiperSlide>
                        <button
                          value="img4"
                          style={{
                            backgroundImage: `url("${data.info.it_img4}")`,
                          }}
                          onClick={changeImgNow}
                        ></button>
                      </SwiperSlide>
                    ) : (
                      ""
                    )}
                    {data.info.it_img5 != null ? (
                      <SwiperSlide>
                        <button
                          value="img5"
                          style={{
                            backgroundImage: `url("${data.info.it_img5}")`,
                          }}
                          onClick={changeImgNow}
                        ></button>
                      </SwiperSlide>
                    ) : (
                      ""
                    )}
                  </Swiper>
                </Box>
              )}

              <div className="goods_info_datasheet">
                <Text fontSize="sm" letterSpacing={-1}>
                  {getTranslation(lang, "marketplaceDetailImageNote")}
                  <br></br>
                  {item_data.info.it_origin === null ||
                  item_data.info.it_origin === "null" ||
                  item_data.info.it_origin === "" ||
                  item_data.info.it_origin === undefined ||
                  item_data.info.it_origin === "undefined" ? (
                    <Button
                      className="item-non-dataSheet"
                      variant="outline"
                      w="98%"
                      h="40px"
                      mt={5}
                      mb={2}
                      size={12}
                      borderRadius={3}
                      ml="1%"
                    >
                      {getTranslation(lang, "marketplaceDatasheet")}
                    </Button>
                  ) : (
                    <Link
                      href={item_data.info.it_origin}
                      target="_blank"
                      className="item-datasheet"
                    >
                      <Button
                        colorScheme="red"
                        variant="outline"
                        w="98%"
                        h="40px"
                        mt={5}
                        mb={2}
                        size={12}
                        borderRadius={3}
                        ml="1%"
                      >
                        {getTranslation(lang, "marketplaceDatasheet")}
                      </Button>
                    </Link>
                  )}
                  {getTranslation(lang, "marketplaceDetailSpec")}
                </Text>
              </div>
            </div>

            <div className="goods_info_list">
              <h1>{it_name}</h1>
              <Text fontSize="md" color="#555" mt="2">
                {
                  it_basic
                  // ? it_basic.length > 65
                  //   ? `${it_basic.slice(0, 65)}...`
                  //   : it_basic
                  // : it_basic
                }
              </Text>
              <LinkBox as="article">
                <div>
                  <ul>
                    <li className="mallview_info_content-manu">
                      <span>
                        {getTranslation(lang, "marketplaceManufcaturer")}
                      </span>
                      <h2>
                        {manufacturer_str !== ""
                          ? manufacturer_str.length > 37
                            ? `${manufacturer_str.slice(0, 37)}...`
                            : manufacturer_str
                          : manufacturer.length > 37
                          ? `${manufacturer.slice(0, 37)}...`
                          : manufacturer}
                      </h2>
                    </li>
                    <li>
                      <span>{getTranslation(lang, "marketplaceBrand")}</span>
                      <span>ONDAPARTS</span>
                    </li>
                    <li className="mallview_info_content-mpn">
                      <span>MPN</span>
                      <span>{it_name}</span>
                    </li>
                    <li className="mallview_info_content-mpn">
                      <span>Date Code</span>
                      <span>{dc ? dc : "-"}</span>
                    </li>
                    <b className="goods_detail_line"></b>

                    <li>
                      <span>{getTranslation(lang, "makretplaceStock")}</span>

                      <span>{max_qty.toLocaleString()} </span>
                    </li>
                    <li>
                      <span>{getTranslation(lang, "inventoryMoq")}</span>
                      <span>{min_qty.toLocaleString()} </span>
                    </li>
                    <li>
                      <span>{getTranslation(lang, "quantity")}</span>
                      <span>
                        {" "}
                        {min_qty > 0 ? (
                          <NumberInput
                            width="120px"
                            defaultValue={min_qty}
                            min={min_qty}
                            max={max_qty}
                            step={multiple}
                            onChange={handleChange}
                          >
                            <NumberInputField />
                            <NumberInputStepper>
                              <NumberIncrementStepper />
                              <NumberDecrementStepper />
                            </NumberInputStepper>
                          </NumberInput>
                        ) : (
                          ""
                        )}
                      </span>
                    </li>
                  </ul>
                </div>
                <b className="goods_detail_line"></b>

                <div className="goods_detail_btns">
                  <div className="goods_btns_wrap">
                    <Button
                      onClick={() =>
                        AddQuoteCart(
                          it_id,
                          total_qty,
                          it_maker,
                          it_brand,
                          it_name
                        )
                      }
                    >
                      {getTranslation(lang, "RFQCart")}
                    </Button>
                    <a href="/en/marketplace/market">
                      {getTranslation(lang, "marketplace")}
                    </a>
                  </div>
                </div>
              </LinkBox>
            </div>
          </div>
          {/* PDF 뷰어 섹션 추가 */}
          {item_data.info.pdf_viewer && (
            <Box mt={8} mb={8} px={4}>
              <Box
                borderWidth="1px"
                borderRadius="lg"
                overflow="hidden"
                boxShadow="md"
                height="800px"
                mt={4}
                bg="white"
              >
                <iframe
                  src={`${item_data.info.pdf_viewer}#view=FitH`}
                  // viewer 없에는 코드
                  // src={`${item_data.info.it_origin}#toolbar=0&navpanes=0&view=FitH`}
                  width="100%"
                  height="100%"
                  title="PDF Viewer"
                  frameBorder="0"
                />
              </Box>
            </Box>
          )}
        </div>
      </BaseLayout>
    </>
  );
}

// This function gets called at build time
export async function getServerSideProps(context) {
  const { req, params, res } = context;
  const { cookies } = req;
  const code = params.code;

  const getdata = await axios.get(
    process.env.ONDA_API_URL + "/api/marketplace/products/" + code,
    {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ` + cookies.token,
      },
    }
  );

  let data = [];

  if (getdata.data.status == 200) {
    data = getdata.data.data;
    data.code = code;
  } else {
    res.setHeader("location", "/");
    res.statusCode = 302;
    res.end();
  }

  // By returning { props: { posts } }, the Blog component
  // will receive `posts` as a prop at build time
  return {
    props: {
      data,
    },
  };
}

export default PartView;
