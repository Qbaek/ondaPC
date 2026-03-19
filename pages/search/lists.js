import { useRouter } from "next/router";
import {
  Box,
  Text,
  Link,
  List,
  ListItem,
  Checkbox,
  Button,
  Image,
  Center,
  Radio,
  RadioGroup,
} from "@chakra-ui/react";

import React, { useState, useEffect, useCallback } from "react";
import BaseLayout from "../../components/base_layout";
import styles from "../../styles/Home.module.css";
import { description, goto, period, logo } from "../../components/search";
import Loading from "../../components/Loading";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { lifecycle } from "../../provider/common";
import { NextSeo } from "next-seo";
import Btn from "../../components/common/btn";
import Swal from "sweetalert2";

// 전역변수
const axios = require("axios").default;
const SEARCH_API_URL = process.env.SEARCH_API_URL;

export default function SearchList() {
  const router = useRouter();

  const { keyword } = router.query;
  const [isShowMaker, setShowMaker] = useState(true);
  const [isShowDistributor, setShowDistributor] = useState(true);
  const [datas, setDatas] = useState([]);
  const [manufacturer, setmMnufacturer] = useState([]);
  const [distributor, setDistributor] = useState([]);
  const [selected, setSelected] = useState([]);
  const [loadingShow, setLoadingShow] = useState(true);
  const [searchShow, setSearchShow] = useState(false);
  const [noneSearchShow, setNoneSearchShow] = useState(false);
  const [searchError, SetsearchError] = useState(false);
  const [filterListManu, setFilterListManu] = useState([]);
  const [filterListSrc, setFilterListSrc] = useState([]);

  useEffect(() => {
    start_search(keyword);
    showSelect();
  }, []);

  // 검색시작
  const start_search = async (keyword) => {
    try {
      if (keyword == "undefined") {
        Swal.fire(
          "잘못된 검색어를 입력하셨습니다."
        ).then((result) => {
          if (result.isConfirmed) {
            window.location.href = "/";
            return;
          }
        });
      }
      //기본적으로 키워드를 인코딩 처리해서 날림
      const encodeKeyword = btoa(decodeURIComponent(keyword));

      // 렌더함수
      async function render(result) {
        if (result.data.data.parts) {
          setFilterListManu(result.data.data.filter.manufacturers);
          setFilterListSrc(result.data.data.filter.sources);
          // 렌더링하기 위한 데이터로 가공
          if (result.data.data.parts.length > 0) {
            setLoadingShow(false);
            setDatas(result.data.data.parts);
          }
          setLoadingShow(false);
        }
      }

      //======= 필터 적용할때 ===================
      if ("type" in router.query) {
        const { source, manufacturer, pn, sort } = router.query;
        var URL = `${SEARCH_API_URL}/search/${encodeKeyword}?type=filter&source=${source}&manufacturer=${manufacturer}&pn=${pn}&sort=${sort}`;
      } else {
        //======== 필터 적용 안할때 ===================
        var URL = `${SEARCH_API_URL}/search/${encodeKeyword}`;
      }

      // 첫번째 fetch
      let res = await axios.get(URL);
      // 첫번째 렌더링 과정에서 데이터가 끝일때
      if (res.data.msg == "Success") {
        // 데이터가 없으면 결과없는 화면 뜨게하기
        if (res.data.data.parts.length === 0) {
          setNoneSearchShow(true);
          setSearchShow(false);
          setLoadingShow(false);
        } else {
          setNoneSearchShow(false);
          setSearchShow(true);
          render(res);
        }
        return;
      } else {
        // 첫번째 렌더링 진행
        setNoneSearchShow(false);
        setSearchShow(true);
        render(res);
      }
      // 아직 데이터가 남았으면 풀링 실행
      if (res.data.msg == "In Process") {
        var intervalID = setInterval(async function () {
          // 연속 fetch
          let res = await axios.get(URL);

          // 마지막 데이터 처리
          if (res.data.msg == "Success") {
            clearInterval(intervalID);
            // 검색결과 없을때
            if (res.data.data.parts.length === 0) {
              setNoneSearchShow(true);
              setSearchShow(false);
            }
          }
          render(res);
        }, 1500); // 1000 milliseconds = 1 second.
      }
      // 검색 에러 대응
    } catch (e) {
      setLoadingShow(false);
      SetsearchError(true);
      setSearchShow(false);
    }
  };

  // selected 된 항목들 표시 해주기
  const showSelect = () => {
    // selected 된 항목들 표시 해주기
    if ("type" in router.query) {
      const { source, manufacturer } = router.query;
      let selectedSource = source.split(",");
      let selectedManufacturer = manufacturer.split(",");

      //배열에서 값이 ''인것 필터링으로 제거
      selectedSource = selectedSource.filter((e) => e != "");
      selectedManufacturer = selectedManufacturer.filter((e) => e != "");

      if (manufacturer !== "" && source !== "") {
        const selectedArray = [...selectedManufacturer, ...selectedSource];
        setDistributor(selectedSource);
        setmMnufacturer(selectedManufacturer);
        setSelected(selectedArray);
      } else if (manufacturer === "") {
        setDistributor(selectedSource);
        setSelected(selectedSource);
      } else if (source === "") {
        setmMnufacturer(selectedManufacturer);
        setSelected(selectedManufacturer);
      } else {
        setSelected([]);
      }
    } else {
      setSelected([]);
    }
  };

  // checkbox 필터선택 함수
  const handleQuery = useCallback((e) => {
    let checked = e.target.checked;
    let value = e.target.value.split(" ");
    // 체크되어있으면 추가
    if (checked === true) {
      if (value[0] === "manufacturer") {
        setmMnufacturer((current) => current.concat(value.slice(1).join(" ")));
      } else {
        setDistributor((current) => current.concat(value[1]));
      }
      setSelected((current) => current.concat(value.slice(1).join(" ")));
    } else {
      // 체크 해제 것들은 제거
      if (value[0] === "manufacturer") {
        setmMnufacturer((current) =>
          current.filter((e) => e !== value.slice(1).join(" "))
        );
      } else {
        setDistributor((current) => current.filter((e) => e !== value[1]));
      }
      setSelected((current) =>
        current.filter((e) => e !== value.slice(1).join(" "))
      );
    }
  });

  // 정렬 체크( 납기 빠른순, 재고 많은 순)
  const handleOrder = (e) => {
    _handleFilterSearch(e);
  };

  //필터적용 버튼 실행 함수
  const _handleFilterSearch = (e) => {
    // 검색된 현재값
    const current = `/search/lists?keyword=${keyword}`;

    // 키워드 검색
    if (e == "keyword") {
      window.location.href = `${current}&type=filtered&manufacturer=${manufacturer}&source=${distributor}&pn=${keyword}&sort=day`;
      return;
    }
    // 라디오 버튼을 눌렀을때 반응하는 실행
    if (e == "day" || e == "qty") {
      window.location.href = `${current}&type=filtered&manufacturer=${manufacturer}&source=${distributor}&pn=&sort=${e}`;
    } else {
      // 필터적용 버튼 눌렀을때 실행
      if (router.query.sort) {
        window.location.href = `${current}&type=filtered&manufacturer=${manufacturer}&source=${distributor}&pn=&sort=${router.query.sort}`;
        // 기본값 필터링은 납기순
      } else {
        window.location.href = `${current}&type=filtered&manufacturer=${manufacturer}&source=${distributor}&pn=&sort=day`;
      }
    }
  };

  // 선택초기화 버튼 실행 함수
  const _handleResetSearch = () => {
    const current = `/search/lists?keyword=${keyword}`;
    window.location.href = `${current}`;
  };

  // 여닫는 함수
  const _handleShowmaker = () => {
    setShowMaker(!isShowMaker);
  };
  const _handleShowDirstributor = () => {
    setShowDistributor(!isShowDistributor);
  };

  return (
    <>
      <NextSeo
        title={decodeURIComponent(keyword) + " - 실시간 재고 검색"}
        description={
          decodeURIComponent(keyword) +
          " 가격비교, 재고확인, 데이터시트, 전자부품 쇼핑몰"
        }
        canonical={
          process.env.PANDA_LIVE_URL +
          "/search/lists?keyword=" +
          decodeURIComponent(keyword)
        }
        openGraph={{
          url:
            process.env.PANDA_LIVE_URL +
            "/search/lists?keyword=" +
            decodeURIComponent(keyword),
        }}
      />
      <BaseLayout>
        <Loading loadingShow={loadingShow} />
        <Box className={styles.container}>
          {/* ============ 검색결과 데이터가 있을때  ============*/}
          <Box className={searchShow ? "search" : "search-hidden"}>
            <Box className="search-filter">
              <Box className="search-filter-box">
                <Box className="search__filter-title flex-center">제조사</Box>
                <List
                  className={
                    "search__filter-list " +
                    (isShowMaker
                      ? "search-filter__overflow-hidden"
                      : "search-filter__overflow-show")
                  }
                >
                  {filterListManu.length > 0
                    ? filterListManu.map((e) => (
                        <ListItem className="search__filter-listItem flex-center">
                          <Box className="search__filter-listItem-grid">
                            {selected.includes(e) ? (
                              <Checkbox
                                className="search__filter-checkbox"
                                value={`manufacturer ${e}`}
                                onChange={handleQuery}
                                defaultIsChecked
                              />
                            ) : (
                              <Checkbox
                                className="search__filter-checkbox"
                                value={`manufacturer ${e}`}
                                onChange={handleQuery}
                              />
                            )}
                            <Text>{e}</Text>
                          </Box>
                        </ListItem>
                      ))
                    : ""}
                </List>
                {filterListManu.length > 5 ? (
                  isShowMaker ? (
                    <Box
                      onClick={_handleShowmaker}
                      className="search-filter-box_count flex-center"
                    >
                      <Text color="red" fontSize={14} fontWeight={"bold"}>
                        더보기+
                      </Text>
                    </Box>
                  ) : (
                    <Box
                      onClick={_handleShowmaker}
                      className="search-filter-box_count  flex-center"
                      color="#E81507"
                      fontSize={14}
                      fontWeight={"bold"}
                    >
                      닫기
                    </Box>
                  )
                ) : (
                  <Box className="search-filter-box_count-none  flex-center" />
                )}
              </Box>
              <Box className="search-filter-box">
                <Box className="search__filter-title  flex-center">셀러</Box>
                <List
                  className={
                    "search__filter-list " +
                    (isShowDistributor
                      ? "search-filter__overflow-hidden"
                      : "search-filter__overflow-show")
                  }
                >
                  {filterListSrc.length > 0
                    ? filterListSrc.map((e) => (
                        <ListItem className="search__filter-listItem flex-center">
                          <Box className="search__filter-listItem-grid">
                            {selected.includes(e) ? (
                              <Checkbox
                                className="search__filter-checkbox"
                                value={`distributor ${e}`}
                                onChange={handleQuery}
                                defaultChecked
                              />
                            ) : (
                              <Checkbox
                                className="search__filter-checkbox"
                                value={`distributor ${e}`}
                                onChange={handleQuery}
                              />
                            )}
                            <Text>{e}</Text>
                          </Box>
                        </ListItem>
                      ))
                    : ""}
                </List>
                {filterListSrc.length > 5 ? (
                  isShowDistributor ? (
                    <Box
                      onClick={_handleShowDirstributor}
                      className="search-filter-box_count flex-center"
                      color="red"
                      fontSize={14}
                      fontWeight={"bold"}
                    >
                      더보기+
                    </Box>
                  ) : (
                    <Box
                      onClick={_handleShowDirstributor}
                      className="search-filter-box_count flex-center"
                      color="#E81507"
                      fontSize={14}
                      fontWeight={"bold"}
                    >
                      닫기
                    </Box>
                  )
                ) : (
                  <Box className="search-filter-box_count-none  flex-center" />
                )}
              </Box>
              <Box className="search-filter-select">
                <Box textAlign="center">
                  <Btn
                    text="선택초기화"
                    classProp="search__filter-reset"
                    backgroundColor="gray"
                    borderRadius="100px"
                    clickEvent={_handleResetSearch}
                  />
                </Box>
                <List className="search__filter-select-list">
                  {selected.length > 0
                    ? selected.map((e) => (
                        <ListItem className="search__filter-listItem flex-center">
                          <Text color="red">{e}</Text>
                        </ListItem>
                      ))
                    : ""}
                </List>
                <Btn
                  text="필터적용"
                  classProp="search-filter-box__selected-btn flex-center"
                  borderRadius="100px"
                  clickEvent={_handleFilterSearch}
                />
              </Box>
            </Box>

            {/*=======*=======*============== 데이터 검색결과 =======*=======*==============*/}

            <Box className="search-main">
              <Box className="search-list__header">
                <Box className="search-list__header__box flex-around">
                  <RadioGroup
                    onChange={handleOrder}
                    value={router.query.pn ? "keyword" : router.query.sort}
                    paddingRight="160px"
                    width="450px"
                    className="search-list__radio flex-between"
                  >
                    <Radio value="day">납기순</Radio>
                    <Radio value="qty">재고순</Radio>
                    <Radio value="keyword">검색어만 보기</Radio>
                  </RadioGroup>
                </Box>
                <Box className="search-blank" />
              </Box>
              <List>
                {datas.length > 0 ? (
                  datas.map((data) =>
                    data.price.length > 0 ? (
                      <ListItem className="search-list__data">
                        <Box className="search-list__content flex-between">
                          <Box className="flex-between">
                            <Image
                              src={
                                data.image_origin
                                  ? data.image_origin
                                  : "/images/no_img.png"
                              }
                              className="search-list__img"
                            />
                            <Box className="search-list__content-info">
                              <Box className="search-list__content-info__up">
                                <Text fontSize="12px" color="gray">
                                  {data.manufacturername_str}
                                </Text>
                                <Text fontSize="16px">{data.pn}</Text>
                              </Box>
                              <Text>{lifecycle(data.LC)}</Text>
                              <Text>{description(data)}</Text>
                            </Box>
                          </Box>
                          <Box className="search-list_content-dataSheetBox ">
                            <Box className="search-list__contents-provider">
                              <Text color="gray" paddingRight="5px">
                                컨텐츠 제공:
                              </Text>
                              <Text color="black">{data.source}</Text>
                            </Box>
                            {data.datasheet ? (
                              <Link href={data.datasheet} isExternal={true}>
                                <Box className="datasheet flex-center">
                                  <FontAwesomeIcon
                                    className="datasheet_icon"
                                    icon={faFilePdf}
                                  />
                                  데이터시트
                                </Box>
                              </Link>
                            ) : (
                              ""
                            )}
                          </Box>
                        </Box>
                        {/*==================== 가격정보 리스트들 =========================*/}
                        <List>
                          {data.price.length > 0
                            ? data.price.map((pics) => (
                                <ListItem className="search-list_provider flex-around">
                                  <Text className=" flex-center" width={100}>
                                    {logo(pics)}
                                  </Text>
                                  {pics.source == "pandaparts" ? (
                                    <Box className="search-list_provider__onday flex-center">
                                      바로출고
                                    </Box>
                                  ) : (
                                    <Box className="search-list_provider__onday-non" />
                                  )}

                                  <Text className=" flex-center" width={150}>
                                    {pics.stock.toLocaleString()} 재고
                                  </Text>

                                  <Text
                                    className=" flex-center"
                                    color="gray"
                                    width={150}
                                  >
                                    {pics.packaging}
                                  </Text>
                                  <Box className="search-list_provider__price">
                                    <Box className="search-list_provider__price-infos">
                                      <Text>
                                        {pics.moq.toLocaleString()}개:
                                      </Text>
                                      {pics.source === "partner" &&
                                      pics.price === 0 ? (
                                        <Text textAlign="right!important">
                                          <Box className="search-list_provider__onday flex-center">
                                            견적가
                                          </Box>
                                        </Text>
                                      ) : (
                                        <Text textAlign="right!important">
                                          {pics.price.toLocaleString()}
                                        </Text>
                                      )}
                                    </Box>
                                    <Box
                                      color="#EE3842"
                                      className="search-list_provider__price-infos"
                                    >
                                      <Text>회원혜택가:</Text>
                                      {pics.source === "partner" &&
                                      pics.hook_price === 0 ? (
                                        <Text textAlign="right!important"></Text>
                                      ) : (
                                        <Text textAlign="right!important">
                                          {pics.hook_price.toLocaleString()}
                                        </Text>
                                      )}
                                    </Box>
                                  </Box>
                                  <Text className=" flex-center" width={150}>
                                    <span
                                      width="30px!important"
                                      padding="0px!important"
                                      margin="0px0px!important"
                                    >
                                      {pics.location}
                                    </span>
                                  </Text>
                                  <Box className="search-list_provider_export">
                                    {period(pics)}
                                  </Box>
                                  <Box textAlign="center" width={200}>
                                    {goto(pics, data)}
                                  </Box>
                                </ListItem>
                              ))
                            : ""}
                        </List>
                      </ListItem>
                    ) : (
                      ""
                    )
                  )
                ) : (
                  <Box></Box>
                )}
              </List>
            </Box>
          </Box>
          {/* ============ 검색결과 데이터가 없을때  ============*/}
          <Box className={noneSearchShow ? "search" : "search-hidden"}>
            <Center>
              <Box className="noneSearch">
                <Image className="noneSearch-img" src="/images/warning 1.png" />
                <Text className="noneSearch-result">검색 결과가 없습니다.</Text>
                <Text>부품번호가 정확한지 확인해보세요.</Text>
                <Text>정확하다면 별도의 견적문의를 해보세요 </Text>
                <Link
                  color="#0b83e6"
                  href={`/estimate/request?it_name=${keyword}`}
                >
                  컴바인봇 견적문의{" "}
                </Link>
              </Box>
            </Center>
          </Box>
          {/* ============ 검색결과 에러가 생길때  ============*/}
          <Box className={searchError ? "search" : "search-hidden"}>
            <Center>
              <Box className="noneSearch">
                <Image className="noneSearch-img" src="/images/warning 1.png" />
                <Text className="noneSearch-result">검색에러</Text>
                <Text>부품번호가 정확한지 확인해보세요.</Text>
                <Text>정확하다면 별도의 견적문의를 해보세요 </Text>
                <Link
                  color="#0b83e6"
                  href={`/estimate/request?it_name=${keyword}`}
                >
                  컴바인봇 견적문의{" "}
                </Link>
              </Box>
            </Center>
          </Box>
        </Box>
      </BaseLayout>
    </>
  );
}
