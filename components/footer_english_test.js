import React from "react";
import {
  Box,
  Text,
  Link,
  Stack,
  Heading,
  Flex,
  VStack,
  List,
  ListItem,
} from "@chakra-ui/react";

import { GetNotice } from "../pages/api/base";
import { checkIEAccess } from "../provider/common";

export default class Footer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      notice: [],
    };
  }
  componentDidMount() {
    checkIEAccess();
  }

  render() {
    const { notice } = this.state;
    return (
      <Box className="maxist_body">
        <Box w="100%" color="#555" borderColor="#ededed">
          <Flex maxWidth="1000px" margin="0 auto">
            <Box flex="1" bg="" pt={10} pb={10}>
              <Text
                style={{
                  display: "block",
                  textAlign: "center",
                  color: "#ccc",
                  fontSize: "12.5px",
                }}
              >
                @partsgo 2024 All Rights Reserved
              </Text>
            </Box>
          </Flex>

          <Box
            backgroundColor="#2D2E49"
            borderTop="1px"
            borderColor="#ededed"
            w="100%"
            p={0}
            pb={7}
            pt={7}
            color="#fff"
            fontSize={13}
            letterSpacing={-0.5}
            align="center"
          >
            <Stack
              direction="row"
              spacing={5}
              align="center"
              mt="5"
              mb="5"
              maxWidth="fit-content"
              margin="0 auto"
            >
              <Link href="/en/policy/service">
                <Text colorScheme="gray" variant="ghost" p="2">
                  Terms
                </Text>
              </Link>
              <Link href="/en/policy/privacy">
                <Text colorScheme="gray" variant="ghost" p="2">
                  Privacy
                </Text>
              </Link>
            </Stack>
            <Text
              maxWidth="1000px"
              margin="0 auto"
              paddingTop="7"
              textAlign="center"
            >
              5F, DI Tower Buliding, 15, Teheran-ro 82-gil, Gangnam-gu, Seoul,
              Republic of Korea
              <br />
            </Text>
          </Box>
        </Box>
      </Box>
    );
  }
}
