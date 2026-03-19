/* eslint-disable react/jsx-no-duplicate-props */
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Text,
  Button,
  Icon,
} from "@chakra-ui/react";
import { FaUser } from "react-icons/fa";
import BaseLayout from "../../components/base_layout";
import React, { useState, useEffect, useRef } from "react";
import { isMemberCheck } from "../../provider/auth";
import Pagination from "react-js-pagination";
import Loading from "../../components/Loading";
import style from "../../styles/Home.module.css";
import { useRouter } from "next/router";
import { GetCookie } from "../../provider/common";

const axios = require("axios").default;

export default function EstimateList() {
  const [loadingShow, setLoadingShow] = useState(true);
  const [estimateData, setEstimateData] = useState([]);
  const [page, setPage] = useState(1);
  const [offset, setOffset] = useState(10);
  const [total, setTotal] = useState(1);
  const [type, setType] = useState("partnumber");
  const [keyword, setKeyword] = useState("");
  const router = useRouter();

  useEffect(() => {
    isMemberCheck();
    if (
      Object.keys(router.query).length === 0 ||
      (router.query.type === "partnumber" &&
        router.query.keyword === "" &&
        Number(router.query.page) === 1)
    ) {
      fetchEstimateData(1);
    } else {
      routerEstimateData(
        router.query.type,
        router.query.keyword,
        Number(router.query.page)
      );
    }
  }, []);

  // 검색시
  const fetchEstimateData = async (changedPage) => {
    try {
      const url =
        process.env.ONDA_API_URL +
        `/api/quotation/buyer?offset=${offset}&page=${changedPage}&type=${type}&keyword=${keyword}`;
      const res = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status == 200) {
        // URL 업데이트
        router.push(
          `/estimate/lists?type=${type}&keyword=${keyword}&page=${changedPage}`,
          undefined,
          { shallow: true }
        );
        setPage(changedPage);
        setOffset(offset);
        setEstimateData(res.data.data);
        setTotal(res.data.data_length);
      }
      setLoadingShow(false);
    } catch (e) {
      setLoadingShow(false);
    }
  };
  // 라우터 의존 검색시
  const routerEstimateData = async (
    changedType,
    changedKeyword,
    changedPage
  ) => {
    try {
      const url =
        process.env.ONDA_API_URL +
        `/api/quotation/buyer?offset=${offset}&page=${changedPage}&type=${changedType}&keyword=${changedKeyword}`;
      const res = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      if (res.data.status == 200) {
        // URL 업데이트
        router.push(
          `/estimate/lists?type=${changedType}&keyword=${changedKeyword}&page=${changedPage}&email=jongyoon@partsgo.co.kr`,
          undefined,
          { shallow: true }
        );
        setKeyword(changedKeyword);
        setPage(changedPage);
        setType(changedType);
        setOffset(offset);
        setEstimateData(res.data.data);
        setTotal(res.data.data_length);
      }
      setLoadingShow(false);
    } catch (e) {
      setLoadingShow(false);
    }
  };

  // 데이터 갱신하기
  const refreshTuiGrid = async (e) => {
    try {
      fetchEstimateData(1);
    } catch (e) {
      console.log("err " + e);
    }
  };

  const selectType = async (e) => {
    setType(e.target.value);
  };

  const selectText = async (e) => {
    setKeyword(e.target.value);
  };

  const handleEnter = async (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  const handleSearch = async () => {
    setPage(1);
    fetchEstimateData(1);
  };
  // 현재 페이지 나타내는 함수
  const handlePageChange = (page) => {
    const customPage = Number(page);
    setPage(customPage);
    fetchEstimateData(customPage);
  };

  return (
    <BaseLayout>
      <Loading loadingShow={loadingShow} />
      <Box className="base_container">
        <Box className="center">
          <Box className="estimate-list__container">
            <Heading
              as="h4"
              size="lg"
              mb="15px"
              color="#333"
              letterSpacing="-2px"
              textAlign="center"
            >
              견적목록
            </Heading>
            <Box className={style.estimate_lists_btn_box}>
              <Box className={style.estimate_search}>
                <select
                  defaultValue="partnumber"
                  className={style.estimate_search_select}
                  onChange={selectType}
                  value={type}
                >
                  <option value="partnumber">부품번호</option>
                  <option value="quotationnumber">견적서번호</option>
                  <option value="quotationname">견적서명</option>
                </select>
                <input
                  className={style.estimate_search_input}
                  onChange={selectText}
                  onKeyPress={handleEnter}
                />
                <Button
                  className={style.estimate_search_btn}
                  onClick={handleSearch}
                >
                  조회
                </Button>
              </Box>
              <Button
                type="button"
                className={style.estimate_list_detail_btn}
                onClick={refreshTuiGrid}
              >
                갱신
              </Button>
            </Box>

            <Box
              bg="#fff"
              color="#333"
              mt="2"
              fontSize="13"
              className="layout-body"
            >
              <Box>
                <Table variant="simple">
                  <Thead>
                    <Tr bg="#f9f9f9">
                      <Th className={style.estimate_td}>순번</Th>
                      <Th className={style.estimate_td}>회원구분</Th>
                      <Th className={style.estimate_td}>견적서번호</Th>
                      <Th className={style.estimate_td}>견적서명</Th>
                      <Th className={style.estimate_td}>요청건수</Th>
                      <Th className={style.estimate_td}>견적수집</Th>
                      <Th className={style.estimate_td}>견적수집상태</Th>
                      <Th className={style.estimate_td}>상세</Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {estimateData != undefined && estimateData.length > 0 ? (
                      estimateData.map((e, i) => (
                        <Tr key={e.es_id}>
                          <Td>{i + 1}</Td>
                          <Td>
                            <Icon
                              as={FaUser}
                              color={e.member_id ? "blue.500" : "gray.400"}
                              w={5}
                              h={5}
                            />
                          </Td>
                          <Td>
                            <a href={`/estimate/detail?p_es_id=${e.p_es_id}`}>
                              <Text
                                color="#337AB7"
                                fontWeight="bold"
                                className="cursor"
                              >
                                {e.p_es_id || "없음"}
                              </Text>
                            </a>
                          </Td>
                          <Td maxW="200px">
                            <Text
                              color="#333"
                              className="cursor"
                              isTruncated // 이 prop만으로도 ellipsis 처리가 됩니다
                              maxW="100%"
                            >
                              {e.p_es_name || "없음"}
                            </Text>
                          </Td>
                          <Td>{e.CNT || 0}</Td>
                          <Td>{e.reg_date.substr(0, 10)}</Td>
                          <Td>
                            {e.qr_status === "complete" ? (
                              <Box className="qna-status-box checked flex-center">
                                수집완료
                              </Box>
                            ) : e.qr_status === "replytomasterpanda" ? (
                              <Box
                                className="qna-status-box pending flex-center"
                                style={{
                                  background: "#337ab7",
                                  color: "#fff",
                                  border: "1px solid #337ab7",
                                }}
                              >
                                회신완료
                              </Box>
                            ) : e.qr_status === "inprogress" ? (
                              <Box
                                className="qna-status-box flex-center"
                                style={{
                                  background: "rgb(255, 205, 86)",
                                  color: "#fff",
                                  border: "1px solid rgb(255, 205, 86)",
                                }}
                              >
                                수집중
                              </Box>
                            ) : (
                              <Box className="qna-status-box   flex-center">
                                수집미완료
                              </Box>
                            )}
                          </Td>
                          <Td>
                            <a
                              href={`/estimate/detail?p_es_id=${e.p_es_id}`}
                              className={style.estimate_link}
                            >
                              상세보기
                            </a>
                          </Td>
                        </Tr>
                      ))
                    ) : (
                      <>
                        <Td textAlign="center" pt="10px" colSpan={7}>
                          등록된 견적내역이 없습니다
                        </Td>
                      </>
                    )}
                  </Tbody>
                </Table>
              </Box>
            </Box>
            <Box marginBottom="20px">
              <Pagination
                activePage={page}
                itemsCountPerPage={offset}
                totalItemsCount={total}
                pageRangeDisplayed={5}
                prevPageText={"‹"}
                nextPageText={"›"}
                onChange={handlePageChange}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </BaseLayout>
  );
}
