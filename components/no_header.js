import styles from "../styles/Home.module.css";
import {
  Box,
  Link,
  Button,
  Center,
  SimpleGrid,
  Heading,
  Flex,
  Spacer,
  Square,
  Badge,
  Text,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { Typeahead, withAsync } from "react-bootstrap-typeahead";
import { useRouter } from "next/router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";
import { GetCookie, GoSearch } from "../provider/common";
import { authLogout } from "../provider/auth";
import { useRecoilState } from "recoil";
import { cartCntState, estimateCntState } from "../atoms/state";
import { GetCartCnt } from "../pages/api/cart";
import { getEstimateDataCnt } from "../pages/api/estimate";

const AsyncTypeahead = withAsync(Typeahead);

export default function Header(props) {
  const router = useRouter();
  const { keyword } = router.query; //미리 할당을 해줘야 처리됨
  const [inputKeyword, setInputKeyword] = useState(keyword);
  const [isLogin, setIsLogin] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const [options, setOptions] = useState([]);
  const [cartBadge, setCartBadge] = useState("red");
  const [cartCnt, setCartCnt] = useRecoilState(cartCntState);
  const [estimateCnt, setEstimateCnt] = useRecoilState(estimateCntState);

  useEffect(() => {}, []);

  return (
    <>
      <Box className="header">
        <Box bg="" w="1000px" pt={5} pb={5} color="#555" className="top-bar">
          <Flex>
            <Box
              className="top-bar_box"
              colorScheme="black"
              variant="ghost"
              size="md"
              fontSize={14}
              p="0"
            >
              견적 플랫폼 온다파츠
            </Box>
            <Spacer />
          </Flex>
        </Box>
        <Box className="search-bar">
          <Flex color="white" w="1000px" h="80px" className="search-gnb">
            <Center w="200px!important" bg="" paddingRight={15}>
              <Link href="/" className="panda-logo">
                <img src="/images/ondalogo.png" alt="로고" />
              </Link>
            </Center>
          </Flex>
        </Box>
      </Box>
    </>
  );
}
