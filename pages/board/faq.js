import {
  Box,
  Center,
  Flex,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import BaseLayout from "../../components/base_layout";
import BoardNavigation from "../../components/navi/boardNavi";
import Loading from "../../components/Loading";

// 전역변수
const axios = require("axios").default;
const MASTER_URL = process.env.MASTER_URL;

export default function Home() {
  const [faqData, setFaqData] = useState([]);
  const [loadingShow, setLoadingShow] = useState(true);

  useEffect(() => {
    getFaq();
    setLoadingShow(true)
  }, []);

  // FAQ 데이터 불러오기
  const getFaq = async () => {
    const URL = MASTER_URL + "/api/v2/board?type=faq";
    const res = await axios.get(URL);
    const array = Object.values(res.data.data);
    setFaqData(array.slice(0, -1));
    setLoadingShow(false);
  };

  return (
    <BaseLayout>
    <Loading loadingShow={loadingShow} />
      <Box className="center">
        <Flex
          color="white"
          templateRows="repeat(2, 1fr)"
          templateColumns="repeat(5, 1fr)"
          gap={4}
        >
          <BoardNavigation />
          <Box width="20px" />
          <Box p="" bg="">
            <Center bg="white" w="750px" h="" color="#555" marginBottom="30px">
              <Accordion defaultIndex={[0]} allowMultiple w="100%">
                {faqData.length > 0 ? (
                  faqData.map((e) => (
                    <AccordionItem>
                      <h2>
                        <AccordionButton>
                          <Box
                            dangerouslySetInnerHTML={{ __html: e.fa_subject }}
                          />
                          <AccordionIcon />
                        </AccordionButton>
                      </h2>
                      <AccordionPanel pb={20} backgroundColor="#f9f9f9">
                        <Box
                          dangerouslySetInnerHTML={{ __html: e.fa_content }}
                        />
                      </AccordionPanel>
                    </AccordionItem>
                  ))
                ) : (
                  ''
                )}
              </Accordion>
            </Center>
          </Box>
        </Flex>
      </Box>
    </BaseLayout>
  );
}
