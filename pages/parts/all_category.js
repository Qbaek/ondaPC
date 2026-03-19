import {
  Box,
  Link,
  Stack,
  SimpleGrid,
  Heading,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  Image,
} from "@chakra-ui/react";

import BaseLayout from "../../components/base_layout";

export default function AllCategory() {
  return (
    <BaseLayout>
      <Box className="base_container">
        <Breadcrumb fontWeight="medium" fontSize="sm" mt="1" paddingBottom="4">
          <BreadcrumbItem>
            <BreadcrumbLink href="#">홈</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbItem isCurrentPage color="#ee3842" fontWeight="bold">
            <BreadcrumbLink href="#">전체 카테고리</BreadcrumbLink>
          </BreadcrumbItem>
        </Breadcrumb>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
           <Link href='/parts/category/10' className='all-category__title-hover all-category__title'> <Image className='all-category__img' src='/images/category/cate1.png'/>반도체</Link>
          </Heading>
        </Box>
        <Box bg="" w="100%" p={4} color="black">
          <Heading as="h5" size="sm">
          <Link href='/parts/category/1011' className='all-category__title-hover all-category__title' > 개별반도체</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/101110' className='all-category__content-hover all-category__title' ><li>다이오드&정류기</li></Link>
            <Link href='/parts/category/101111' className='all-category__content-hover all-category__title' ><li>개별반도체 모듈</li></Link>
            <Link href='/parts/category/101112' className='all-category__content-hover all-category__title' ><li>사이리스터</li></Link>
            <Link href='/parts/category/101113' className='all-category__content-hover all-category__title' ><li>트랜지스터</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="" w="100%" p={4} color="black">
          <Heading as="h5" size="sm">
            <Link href='/parts/category/1012' className='all-category__title-hover all-category__title' > 임베디드 프로세서&컨트롤러</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
          <Link href='/parts/category/101210' className='all-category__content-hover all-category__title' ><li>CPLD - 복합 프로그램 가능 논리 소자</li></Link>
          <Link href='/parts/category/101211' className='all-category__content-hover all-category__title' ><li>CPU - 중앙 처리 장치</li></Link>
          <Link href='/parts/category/101212' className='all-category__content-hover all-category__title' ><li>디지털 신호 프로세서 및 컨트롤러 - DSP, DSC</li></Link>
          <Link href='/parts/category/101214' className='all-category__content-hover all-category__title' ><li>FPGA - 구성 메모리</li></Link>
          <Link href='/parts/category/101215' className='all-category__content-hover all-category__title' ><li>FPGA - 필드 프로그래밍 지원 게이트 어레이</li></Link>
          <Link href='/parts/category/101216' className='all-category__content-hover all-category__title' ><li>마이크로컨트롤러 - MCU</li></Link>
          <Link href='/parts/category/101217' className='all-category__content-hover all-category__title' ><li>마이크로프로세서 - MPU</li></Link>
          <Link href='/parts/category/101218' className='all-category__content-hover all-category__title' ><li>프로세서 - 애플리케이션 특화용</li></Link>
          <Link href='/parts/category/101219' className='all-category__content-hover all-category__title' ><li>RF 시스템 온 칩 - SoC</li></Link>
          <Link href='/parts/category/101220' className='all-category__content-hover all-category__title' ><li>SPLD - 단순 프로그램 가능 논리 소자</li></Link>
          <Link  className=' all-category__title' ><li>시스템 온 칩 - SoC</li></Link>
          <Link href='/parts/category/101213' fontSize='10px!important' className='all-category__content-hover all-category__title' ><li>EEPLD(Electronically Erasable Programmable Logic Devices)</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="" w="100%" p={4} color="black">
          <Heading as="h5" size="sm">
            <Link href='/parts/category/1013' className='all-category__title-hover all-category__title' > 직접회로</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/101310' className='all-category__content-hover all-category__title' ><li>능동 필터</li></Link>
            <Link href='/parts/category/101311' className='all-category__content-hover all-category__title' ><li>증폭기 IC</li></Link>
            <Link href='/parts/category/101312' className='all-category__content-hover all-category__title' ><li>오디오 IC</li></Link>
            <Link href='/parts/category/101313' className='all-category__content-hover all-category__title' ><li>칩셋</li></Link>
            <Link href='/parts/category/101314' className='all-category__content-hover all-category__title' ><li>클럭 및 타이머 IC</li></Link>
            <Link href='/parts/category/101315' className='all-category__content-hover all-category__title' ><li>통신 및 네트워킹 IC</li></Link>
            <Link href='/parts/category/101316' className='all-category__content-hover all-category__title' ><li>카운터 IC</li></Link>
            <Link href='/parts/category/101317' className='all-category__content-hover all-category__title' ><li>데이터 변환 IC</li></Link>
            <Link href='/parts/category/101318' className='all-category__content-hover all-category__title' ><li>디지털 전위차계 IC</li></Link>
            <Link href='/parts/category/101319' className='all-category__content-hover all-category__title' ><li>드라이버 IC</li></Link>
            <Link href='/parts/category/101320' className='all-category__content-hover all-category__title' ><li>내장 프로세서 및 컨트롤러</li></Link>
            <Link href='/parts/category/101321' className='all-category__content-hover all-category__title' ><li>이퀄라이저</li></Link>
            <Link href='/parts/category/101322' className='all-category__content-hover all-category__title' ><li>인터페이스 IC</li></Link>
            <Link href='/parts/category/101323' className='all-category__content-hover all-category__title' ><li>논리 IC</li></Link>
            <Link href='/parts/category/101324' className='all-category__content-hover all-category__title' ><li>메모리 IC</li></Link>
            <Link href='/parts/category/101325' className='all-category__content-hover all-category__title' ><li>멀티미디어 IC</li></Link>
           <Link href='/parts/category/101326' className='all-category__content-hover all-category__title' ><li>광커플러 / 포토커플러</li></Link> 
            <Link href='/parts/category/101327' className='all-category__content-hover all-category__title' ><li>전원 관리 IC</li></Link>
            <Link  className='all-category__title' ><li>프로그램 가능 논리 IC</li></Link>
            <Link href='/parts/category/101329' className='all-category__content-hover all-category__title' ><li>보안 IC / 인증 IC</li></Link>
           <Link href='/parts/category/101330' className='all-category__content-hover all-category__title' ><li>스위치 IC</li></Link> 
            <Link href='/parts/category/101331' className='all-category__content-hover all-category__title' ><li>무선 및 RF 집적 회로</li></Link>
            <Link href='/parts/category/101332' className='all-category__content-hover all-category__title' ><li>선형</li></Link>
            <Link href='/parts/category/101333' className='all-category__content-hover all-category__title' ><li>특수 IC</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="" w="100%" p={4} color="black">
          <Heading as="h5" size="sm">
            <Link href='/parts/category/1014' className='all-category__title-hover all-category__title' > 메모리</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/101410' className='all-category__content-hover all-category__title' ><li>DRAM</li></Link>
            <Link href='/parts/category/101411' className='all-category__content-hover all-category__title' ><li>EEPROM</li></Link>
            <Link href='/parts/category/101412' className='all-category__content-hover all-category__title' ><li>eMMC</li></Link>
            <Link href='/parts/category/101413' className='all-category__content-hover all-category__title' ><li>EPROM</li></Link>
            <Link href='/parts/category/101414' className='all-category__content-hover all-category__title' ><li>FIFO</li></Link>
            <Link href='/parts/category/101415' className='all-category__content-hover all-category__title' ><li>F램</li></Link>
            <Link href='/parts/category/101416' className='all-category__content-hover all-category__title' ><li>관리형 NAND</li></Link>
            <Link href='/parts/category/101417' className='all-category__content-hover all-category__title' ><li>메모리 컨트롤러</li></Link>
            <Link href='/parts/category/101418' className='all-category__content-hover all-category__title' ><li>메모리 IC 개발 툴</li></Link>
            <Link  className='all-category__title' ><li>메모리 모듈 및 메모리 카드</li></Link>
            <Link href='/parts/category/101420' className='all-category__content-hover all-category__title' ><li>멀티칩 패키지</li></Link>
            <Link href='/parts/category/101421' className='all-category__content-hover all-category__title' ><li>NAND 플래시</li></Link>
            <Link href='/parts/category/101422' className='all-category__content-hover all-category__title' ><li>NOR 플래시</li></Link>
            <Link href='/parts/category/101423' className='all-category__content-hover all-category__title' ><li>NVRAM</li></Link>
            <Link href='/parts/category/101424' className='all-category__content-hover all-category__title' ><li>SRAM</li></Link>
            <Link  className='all-category__title' ><li>스토리지</li></Link>
            <Link href='/parts/category/101426' className='all-category__content-hover all-category__title' ><li>범용 플래시 스토리지(UFS)</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="" w="100%" p={4} color="black">
          <Heading as="h5" size="sm">
          <Link href='/parts/category/1015' className='all-category__title-hover all-category__title' > 무선&무선주파수 반도체</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/101510' className='all-category__content-hover all-category__title' ><li>PIN 다이오드</li></Link>
            <Link  className=' all-category__title' ><li>트랜지스터 RF</li></Link>
            <Link href='/parts/category/101512' className='all-category__content-hover all-category__title' ><li>무선 및 RF 집적 회로</li></Link>
            <Link href='/parts/category/101513' className='all-category__content-hover all-category__title' ><li>RF/IF 및 RFID</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/21' className='all-category__title-hover all-category__title' > <Image className='all-category__img' src='/images/category/cate2.png'/>전원</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2110' className='all-category__content-hover all-category__title' ><li>AC 전원 코드</li></Link>
            <Link href='/parts/category/2111' className='all-category__content-hover all-category__title' ><li>AC 전원 인입 모듈</li></Link>
            <Link href='/parts/category/2112' className='all-category__content-hover all-category__title' ><li>AC 전원 플러그 및 콘센트</li></Link>
            <Link href='/parts/category/2113' className='all-category__content-hover all-category__title' ><li>배터리</li></Link>
            <Link href='/parts/category/2114' className='all-category__content-hover all-category__title' ><li>배터리 홀더, 클립 및 접점</li></Link>
            <Link href='/parts/category/2115' className='all-category__content-hover all-category__title' ><li>배터리 충전기기</li></Link>
            <Link href='/parts/category/2116' className='all-category__content-hover all-category__title' ><li>DC 전원 커넥터기</li></Link>
            <Link href='/parts/category/2117' className='all-category__content-hover all-category__title' ><li>DC 전원 코드</li></Link>
            <Link href='/parts/category/2118' className='all-category__content-hover all-category__title' ><li>DC/DC 변환기</li></Link>
            <Link href='/parts/category/2119' className='all-category__content-hover all-category__title' ><li>전원 조건</li></Link>
            <Link href='/parts/category/2120' className='all-category__content-hover all-category__title' ><li>파워 인버터기</li></Link>
            <Link  className='all-category__title' ><li>전원 관리 IC</li></Link>
            <Link href='/parts/category/2122' className='all-category__content-hover all-category__title' ><li>전원 공급 장치</li></Link>
            <Link  className=' all-category__title' ><li>슈퍼콘덴서</li></Link>
            <Link href='/parts/category/2124' className='all-category__content-hover all-category__title' ><li>변압기</li></Link>
            <Link href='/parts/category/2125' className='all-category__content-hover all-category__title' ><li>절연기</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/22' className='all-category__title-hover all-category__title'><Image className='all-category__img' src='/images/category/cate3.png'/>센서</Link>
          </Heading>
        </Box>
        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link  className='all-category__title' ><li>오디오 센서</li></Link>
            <Link href='/parts/category/2211' className='all-category__content-hover all-category__title' ><li>생체 인식 센서</li></Link>
            <Link href='/parts/category/2212' className='all-category__content-hover all-category__title' ><li>커패시티브 터치 센서</li></Link>
            <Link href='/parts/category/2213' className='all-category__content-hover all-category__title' ><li>전류 센서</li></Link>
            <Link href='/parts/category/2214' className='all-category__content-hover all-category__title' ><li>인코더</li></Link>
            <Link href='/parts/category/2215' className='all-category__content-hover all-category__title' ><li>환경 센서</li></Link>
            <Link href='/parts/category/2216' className='all-category__content-hover all-category__title' ><li>플로우 센서</li></Link>
            <Link href='/parts/category/2217' className='all-category__content-hover all-category__title' ><li>세기 센서 및 부하 셀</li></Link>
            <Link href='/parts/category/2218' className='all-category__content-hover all-category__title' ><li>선형 변위 센서</li></Link>
            <Link href='/parts/category/2219' className='all-category__content-hover all-category__title' ><li>액량 센서</li></Link>
            <Link href='/parts/category/2220' className='all-category__content-hover all-category__title' ><li>자기 센서</li></Link>
            <Link href='/parts/category/2221' className='all-category__content-hover all-category__title' ><li>동작 및 위치 센서</li></Link>
            <Link href='/parts/category/2222' className='all-category__content-hover all-category__title' ><li>광센서</li></Link>
            <Link href='/parts/category/2223' className='all-category__content-hover all-category__title' ><li>압력 센서</li></Link>
           <Link href='/parts/category/2224' className='all-category__content-hover all-category__title' > <li>근접 센서</li></Link>
            <Link href='/parts/category/2225' className='all-category__content-hover all-category__title' ><li>센서 개발 툴</li></Link>
            <Link href='/parts/category/2226' className='all-category__content-hover all-category__title' ><li>센서 하드웨어 및 부속품</li></Link>
            <Link href='/parts/category/2227' className='all-category__content-hover all-category__title' ><li>온도 센서</li></Link>
            <Link href='/parts/category/2228' className='all-category__content-hover all-category__title' ><li>부속품</li></Link>
            <Link href='/parts/category/2229' className='all-category__content-hover all-category__title' ><li>증폭기</li></Link>
            <Link href='/parts/category/2230' className='all-category__content-hover all-category__title' ><li>컬러 센서</li></Link>
            <Link href='/parts/category/2231' className='all-category__content-hover all-category__title' ><li>입자, 먼지 센서</li></Link>
            <Link href='/parts/category/2232' className='all-category__content-hover all-category__title' ><li>부동, 레벨 센서</li></Link>
            <Link href='/parts/category/2233' className='all-category__content-hover all-category__title' ><li>가스 센서</li></Link>
            <Link href='/parts/category/2234' className='all-category__content-hover all-category__title' ><li>습도, 수분 센서</li></Link>
            <Link href='/parts/category/2235' className='all-category__content-hover all-category__title' ><li>이미지 센서, 카메라</li></Link>
            <Link href='/parts/category/2236' className='all-category__content-hover all-category__title' ><li>IrDA 트랜시버 모듈</li></Link>
            <Link href='/parts/category/2237' className='all-category__content-hover all-category__title' ><li>LVDT 트랜스듀서(선형 가변 차동 변압기)</li></Link>
            <Link href='/parts/category/2238' className='all-category__content-hover all-category__title' ><li>다기능</li></Link>
            <Link href='/parts/category/2239' className='all-category__content-hover all-category__title' ><li>충격 센서</li></Link>
            <Link href='/parts/category/2240' className='all-category__content-hover all-category__title' ><li>솔라 셀</li></Link>
           <Link href='/parts/category/2241' className='all-category__content-hover all-category__title' > <li>특수 센서</li></Link>
           <Link href='/parts/category/2242' className='all-category__content-hover all-category__title' > <li>스트레인 게이지</li></Link>
            <Link href='/parts/category/2243' className='all-category__content-hover all-category__title' ><li>초음파 수신기/송신기</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/12' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate4.png'/>커넥터</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1210' className='all-category__content-hover all-category__title' ><li>오디오 및 비디오 커넥터</li></Link>
            <Link href='/parts/category/1211' className='all-category__content-hover all-category__title' ><li>자동차용 커넥터</li></Link>
            <Link href='/parts/category/1212' className='all-category__content-hover all-category__title' ><li>백플레인 커넥터</li></Link>
            <Link href='/parts/category/1213' className='all-category__content-hover all-category__title' ><li>보드-보드 및 메자닌 커넥터</li></Link>
            <Link href='/parts/category/1214' className='all-category__content-hover all-category__title' ><li>카드 엣지 커넥터</li></Link>
            <Link href='/parts/category/1215' className='all-category__content-hover all-category__title' ><li>원형 커넥터</li></Link>
            <Link href='/parts/category/1216' className='all-category__content-hover all-category__title' ><li>데이터 버스 구성품</li></Link>
            <Link href='/parts/category/1217' className='all-category__content-hover all-category__title' ><li>D-Sub 커넥터</li></Link>
            <Link href='/parts/category/1218' className='all-category__content-hover all-category__title' ><li>FFC / FPC</li></Link>
           <Link href='/parts/category/1219' className='all-category__content-hover all-category__title' > <li>광섬유 커넥터</li></Link>
            <Link href='/parts/category/1220' className='all-category__content-hover all-category__title' ><li>헤더 및 와이어 하우징</li></Link>
            <Link href='/parts/category/1221' className='all-category__content-hover all-category__title' ><li>I/O 커넥터</li></Link>
            <Link href='/parts/category/1222' className='all-category__content-hover all-category__title' ><li>IC 및 부품 소켓</li></Link>
            <Link href='/parts/category/1223' className='all-category__content-hover all-category__title' ><li>IEEE 1394 커넥터</li></Link>
            <Link href='/parts/category/1224' className='all-category__content-hover all-category__title' ><li>접속 시스템</li></Link>
            <Link href='/parts/category/1225' className='all-category__content-hover all-category__title' ><li>조명 커넥터</li></Link>
            <Link href='/parts/category/1226' className='all-category__content-hover all-category__title' ><li>메모리 커넥터</li></Link>
            <Link href='/parts/category/1227' className='all-category__content-hover all-category__title' ><li>MIL-Spec / MIL-타입</li></Link>
            <Link href='/parts/category/1228' className='all-category__content-hover all-category__title' ><li>모듈 커넥터 / 이더넷 커넥터</li></Link>
            <Link href='/parts/category/1229' className='all-category__content-hover all-category__title' ><li>핀 및 소켓 커넥터</li></Link>
            <Link href='/parts/category/1230' className='all-category__content-hover all-category__title' ><li>파워 커넥터</li></Link>
            <Link href='/parts/category/1231' className='all-category__content-hover all-category__title' ><li>RF 상호연결선</li></Link>
            <Link href='/parts/category/1232' className='all-category__content-hover all-category__title' ><li>태양 전지 커넥터 / 광 전지 커넥터</li></Link>
            <Link href='/parts/category/1233' className='all-category__content-hover all-category__title' ><li>터미널 블록</li></Link>
            <Link href='/parts/category/1234' className='all-category__content-hover all-category__title' ><li>터미널</li></Link>
            <Link href='/parts/category/1235' className='all-category__content-hover all-category__title' ><li>지정되지 않은 커넥터</li></Link>
            <Link href='/parts/category/1236' className='all-category__content-hover all-category__title' ><li>USB 커넥터</li></Link>
            <Link href='/parts/category/1237' className='all-category__content-hover all-category__title' ><li>바나나 및 팀 커넥터</li></Link>
            <Link href='/parts/category/1238' className='all-category__content-hover all-category__title' ><li>배럴</li></Link>
            <Link href='/parts/category/1239' className='all-category__content-hover all-category__title' ><li>계열 간 어댑터</li></Link>
            <Link href='/parts/category/1240' className='all-category__content-hover all-category__title' ><li>블레이드형 전력 커넥터</li></Link>
            <Link href='/parts/category/1241' className='all-category__content-hover all-category__title' ><li>동축 커넥터(RF)</li></Link>
            <Link href='/parts/category/1242' className='all-category__content-hover all-category__title' ><li>접점</li></Link>
            <Link href='/parts/category/1243' className='all-category__content-hover all-category__title' ><li>D형 커넥터</li></Link>
            <Link href='/parts/category/1244' className='all-category__content-hover all-category__title' ><li>고강도 커넥터</li></Link>
           <Link href='/parts/category/1245' className='all-category__content-hover all-category__title' > <li>키스톤</li></Link>
            <Link href='/parts/category/1246' className='all-category__content-hover all-category__title' ><li>LGH 커넥터</li></Link>
            <Link href='/parts/category/1247' className='all-category__content-hover all-category__title' ><li>메모리 커넥터</li></Link>
           <Link href='/parts/category/1248' className='all-category__content-hover all-category__title' > <li>광발전(태양광 패널) 커넥터</li></Link>
            <Link href='/parts/category/1249' className='all-category__content-hover all-category__title' ><li>플러그형 커넥터</li></Link>
            <Link href='/parts/category/1250' className='all-category__content-hover all-category__title' ><li>직사각형 커넥터</li></Link>
           <Link href='/parts/category/1251' className='all-category__content-hover all-category__title' > <li>분로, 점퍼</li></Link>
            <Link href='/parts/category/1252' className='all-category__content-hover all-category__title' ><li>IC용 소켓, 트랜지스터</li></Link>
            <Link href='/parts/category/1253' className='all-category__content-hover all-category__title' ><li>무접점 조명 커넥터</li></Link>
            <Link href='/parts/category/1254' className='all-category__content-hover all-category__title' ><li>단자 스트립 및 터렛 기판</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/20' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate5.png'/>수동부품</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2010' className='all-category__content-hover all-category__title'><li>안테나</li></Link>
            <Link href='/parts/category/2011' className='all-category__content-hover all-category__title' ><li>오디오 변압기/신호 변압기</li></Link>
            <Link href='/parts/category/2012' className='all-category__content-hover all-category__title' ><li>콘덴서</li></Link>
            <Link href='/parts/category/2013' className='all-category__content-hover all-category__title' ><li>EMI 필터 / EMI 억제</li></Link>
            <Link href='/parts/category/2014' className='all-category__content-hover all-category__title' ><li>인코더</li></Link>
            <Link href='/parts/category/2015' className='all-category__content-hover all-category__title' ><li>페라이트</li></Link>
            <Link href='/parts/category/2016' className='all-category__content-hover all-category__title' ><li>필터</li></Link>
            <Link href='/parts/category/2017' className='all-category__content-hover all-category__title' ><li>주파수 제어 및 타이밍 장치</li></Link>
            <Link href='/parts/category/2018' className='all-category__content-hover all-category__title' ><li>인덕터, 초크 및 코일</li></Link>
            <Link href='/parts/category/2019' className='all-category__content-hover all-category__title' ><li>전위차계, 트리머 및 가변저항기</li></Link>
            <Link href='/parts/category/2020' className='all-category__content-hover all-category__title' ><li>저항기</li></Link>
            <Link href='/parts/category/2021' className='all-category__content-hover all-category__title' ><li>신호 컨디셔닝</li></Link>
            <Link href='/parts/category/2022' className='all-category__content-hover all-category__title' ><li>서미스터 - NTC</li></Link>
           <Link  className=' all-category__title' > <li>서미스터 - PTC</li></Link>
            <Link href='/parts/category/2024' className='all-category__content-hover all-category__title' ><li>바리스터</li></Link>
            <Link href='/parts/category/2025' className='all-category__content-hover all-category__title' ><li>수정, 발진기, 공진기</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/11' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate6.png'/>회로 보호</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1110' className='all-category__content-hover all-category__title'><li>회로 차단기 및 부속품</li></Link>
            <Link href='/parts/category/1111' className='all-category__content-hover all-category__title'><li>회로 보호 키트</li></Link>
            <Link href='/parts/category/1112' className='all-category__content-hover all-category__title'><li>ESD 압축기 / TVS 다이오드</li></Link>
            <Link href='/parts/category/1113' className='all-category__content-hover all-category__title'><li>전기, 특수 퓨즈</li></Link>
            <Link href='/parts/category/1114' className='all-category__content-hover all-category__title'><li>퓨즈 홀더</li></Link>
            <Link href='/parts/category/1115' className='all-category__content-hover all-category__title'><li>퓨즈</li></Link>
            <Link href='/parts/category/1116' className='all-category__content-hover all-category__title'><li>가스방전관-GDTs / 가스 플라즈마 어레스터</li></Link>
            <Link href='/parts/category/1117' className='all-category__content-hover all-category__title'><li>LED 보호 장치</li></Link>
            <Link href='/parts/category/1118' className='all-category__content-hover all-category__title'><li>GFCI(Ground Fault Circuit Interrupter)</li></Link>
            <Link href='/parts/category/1119' className='all-category__content-hover all-category__title'><li>유입 전류 제한기(ICL)</li></Link>
            <Link href='/parts/category/1120' className='all-category__content-hover all-category__title'><li>재복구 퓨즈 - PPTC</li></Link>
            <Link href='/parts/category/1121' className='all-category__content-hover all-category__title'><li>서지 억제기</li></Link>
            <Link href='/parts/category/1122' className='all-category__content-hover all-category__title'><li>열 컷오프</li></Link>
            <Link href='/parts/category/1123' className='all-category__content-hover all-category__title'><li>서미스터</li></Link>
            <Link href='/parts/category/1124' className='all-category__content-hover all-category__title'><li>사이리스터</li></Link>
            <Link href='/parts/category/1125' className='all-category__content-hover all-category__title'><li>바리스터</li></Link>
            <Link href='/parts/category/1126' className='all-category__content-hover all-category__title'><li>TVS-혼합 기술</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/19' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate7.png'/>광전자공학</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link  className=' all-category__title'><li>역광 조명 부품</li></Link>
            <Link href='/parts/category/1911' className='all-category__content-hover all-category__title'><li>디스플레이</li></Link>
            <Link className=' all-category__title'><li>드라이버</li></Link>
            <Link href='/parts/category/1913' className='all-category__content-hover all-category__title'><li>광섬유</li></Link>
            <Link href='/parts/category/1914' className='all-category__content-hover all-category__title'><li>적외선 데이터 통신</li></Link>
            <Link href='/parts/category/1915' className='all-category__content-hover all-category__title'><li>램프 및 홀더</li></Link>
            <Link href='/parts/category/1916' className='all-category__content-hover all-category__title'><li>레이저</li></Link>
            <Link  className=' all-category__title'><li>LED 방출기</li></Link>
            <Link href='/parts/category/1918' className='all-category__content-hover all-category__title'><li>LED 표시</li></Link>
            <Link href='/parts/category/1919' className='all-category__content-hover all-category__title'><li>LED 발광</li></Link>
            <Link href='/parts/category/1920' className='all-category__content-hover all-category__title'><li>광학 검출기 및 센서</li></Link>
            <Link href='/parts/category/1921' className='all-category__content-hover all-category__title'><li>광 스위치</li></Link>
            <Link  className='all-category__title'><li>광커플러 / 포토커플러</li></Link>
            <Link href='/parts/category/1923' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/1924' className='all-category__content-hover all-category__title'><li>주소 지정 가능, 특수</li></Link>
            <Link href='/parts/category/1925' className='all-category__content-hover all-category__title'><li>전자 발광</li></Link>
            <Link href='/parts/category/1926' className='all-category__content-hover all-category__title'><li>인버터</li></Link>
            <Link href='/parts/category/1927' className='all-category__content-hover all-category__title'><li>광학 - 렌즈</li></Link>
            <Link href='/parts/category/1928' className='all-category__content-hover all-category__title'><li>패널 지시등, 파일럿 램프</li></Link>
            <Link href='/parts/category/1929' className='all-category__content-hover all-category__title'><li>터치 스크린 오버레이</li></Link>
            <Link href='/parts/category/1930' className='all-category__content-hover all-category__title'><li>크세논광</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/18' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate8.png'/>LED 조명</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link  className='all-category__title'><li>LED 전구 및 모듈</li></Link>
            <Link  className=' all-category__title'><li>LED 방출기</li></Link>
            <Link  className=' all-category__title'><li>LED 조명 전자 부품</li></Link>
            <Link href='/parts/category/1813' className='all-category__content-hover all-category__title'><li>
              LED 전구 및 모듈LED 방출기LED 조명 전자 부품LED 조명 기계 부품
            </li></Link>
            <Link  className='all-category__title'><li>LED 조명 광학 부품</li></Link>
            <Link href='/parts/category/1815' className='all-category__content-hover all-category__title'><li>조명 커넥터</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/26' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate9.png'/>전선&케이블</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2610' className='all-category__content-hover all-category__title'><li>케이블 어셈블리</li></Link>
            <Link href='/parts/category/2611' className='all-category__content-hover all-category__title'><li>동축 케이블</li></Link>
            <Link href='/parts/category/2612' className='all-category__content-hover all-category__title'><li>FFC / FPC 점퍼 케이블</li></Link>
            <Link href='/parts/category/2613' className='all-category__content-hover all-category__title'><li>파이버 옵틱</li></Link>
            <Link href='/parts/category/2614' className='all-category__content-hover all-category__title'><li>플랫 케이블</li></Link>
            <Link href='/parts/category/2615' className='all-category__content-hover all-category__title'><li>훅업 와이어</li></Link>
            <Link href='/parts/category/2616' className='all-category__content-hover all-category__title'><li>멀티 컨덕터 및 단일쌍 케이블</li></Link>
            <Link href='/parts/category/2617' className='all-category__content-hover all-category__title'><li>와이어 및 케이블 관리</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/13' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate10.png'/>전기기계부품</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1310' className='all-category__content-hover all-category__title'><li>오디오 장치</li></Link>
            <Link href='/parts/category/1311' className='all-category__content-hover all-category__title'><li>회로 차단기</li></Link>
            <Link href='/parts/category/1312' className='all-category__content-hover all-category__title'><li>인코더</li></Link>
            <Link href='/parts/category/1313' className='all-category__content-hover all-category__title'><li>하드웨어</li></Link>
            <Link href='/parts/category/1314' className='all-category__content-hover all-category__title'><li>I/O 모듈</li></Link>
            <Link href='/parts/category/1315' className='all-category__content-hover all-category__title'><li>산업 자동화</li></Link>
           <Link href='/parts/category/1316' className='all-category__content-hover all-category__title'> <li>노브 및 다이얼</li></Link>
            <Link href='/parts/category/1317' className='all-category__content-hover all-category__title'><li>모터 및 드라이브</li></Link>
            <Link href='/parts/category/1318' className='all-category__content-hover all-category__title'><li>프린터</li></Link>
           <Link href='/parts/category/1319' className='all-category__content-hover all-category__title'> <li>릴레이</li></Link>
            <Link href='/parts/category/1320' className='all-category__content-hover all-category__title'><li>스위치</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/23' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate11.png'/>테스트&측정기</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link  className=' all-category__title'><li>분석기</li></Link>
            <Link href='/parts/category/2311' className='all-category__content-hover all-category__title'><li>감쇠기- 상호 연결</li></Link>
            <Link href='/parts/category/2312' className='all-category__content-hover all-category__title'><li>오디오/비디오 테스트 장비</li></Link>
            <Link href='/parts/category/2313' className='all-category__content-hover all-category__title'><li>배터리 테스터</li></Link>
            <Link href='/parts/category/2314' className='all-category__content-hover all-category__title'><li>벤치 탑 전원공급장치</li></Link>
            <Link href='/parts/category/2315' className='all-category__content-hover all-category__title'><li>보정 장비</li></Link>
            <Link href='/parts/category/2316' className='all-category__content-hover all-category__title'><li>보정, 보증 및 서비스 계획</li></Link>
            <Link href='/parts/category/2317' className='all-category__content-hover all-category__title'><li>구성품 테스터</li></Link>
            <Link href='/parts/category/2318' className='all-category__content-hover all-category__title'><li>카운터 및 타코미터</li></Link>
            <Link href='/parts/category/2319' className='all-category__content-hover all-category__title'><li>데이터 로깅 및 수집</li></Link>
            <Link href='/parts/category/2320' className='all-category__content-hover all-category__title'><li>디케이드 박스</li></Link>
            <Link href='/parts/category/2321' className='all-category__content-hover all-category__title'><li>환경 테스트 장비</li></Link>
            <Link href='/parts/category/2322' className='all-category__content-hover all-category__title'><li>광섬유 테스트</li></Link>
            <Link href='/parts/category/2323' className='all-category__content-hover all-category__title'><li>주파수 카운터</li></Link>
            <Link href='/parts/category/2324' className='all-category__content-hover all-category__title'><li>함수 발생기 및 합성기</li></Link>
            <Link href='/parts/category/2325' className='all-category__content-hover all-category__title'><li>절연 테스터 / 절연저항계</li></Link>
            <Link href='/parts/category/2326' className='all-category__content-hover all-category__title'><li>LAN/통신/케이블 테스팅</li></Link>
            <Link  className=' all-category__title'><li>멀티미터 및 전압계</li></Link>
            <Link href='/parts/category/2328' className='all-category__content-hover all-category__title'><li>오실로스코프</li></Link>
            <Link href='/parts/category/2329' className='all-category__content-hover all-category__title'><li>패널 미터</li></Link>
            <Link href='/parts/category/2330' className='all-category__content-hover all-category__title'><li>RF 테스트 장비</li></Link>
            <Link href='/parts/category/2331' className='all-category__content-hover all-category__title'><li>소스 계측 장치 - SMU</li></Link>
            <Link href='/parts/category/2332' className='all-category__content-hover all-category__title'><li>테스트 장비 액세서리</li></Link>
            <Link  className=' all-category__title'><li>시험 장비 전원 코드</li></Link>
            <Link className=' all-category__title'><li>열화상 카메라</li></Link>
            <Link href='/parts/category/2335' className='all-category__content-hover all-category__title'><li>타이머</li></Link>
            <Link href='/parts/category/2336' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/2337' className='all-category__content-hover all-category__title'><li>장비</li></Link>
            <Link href='/parts/category/2338' className='all-category__content-hover all-category__title'><li>테스트 클립</li></Link>
            <Link href='/parts/category/2339' className='all-category__content-hover all-category__title'><li>테스트 리드</li></Link>
            <Link href='/parts/category/2340' className='all-category__content-hover all-category__title'><li>테스트 포인트</li></Link>
            <Link href='/parts/category/2341' className='all-category__content-hover all-category__title'><li>테스트 프로브 팁</li></Link>
            <Link href='/parts/category/2342' className='all-category__content-hover all-category__title'><li>온도계</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/26' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate12.png'/>공구&물자</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2510' className='all-category__content-hover all-category__title'><li>액세서리</li></Link>
            <Link href='/parts/category/2511' className='all-category__content-hover all-category__title'><li>접착 테이프</li></Link>
            <Link href='/parts/category/2512' className='all-category__content-hover all-category__title'><li>정전기 방지 제어 제품</li></Link>
            <Link href='/parts/category/2513' className='all-category__content-hover all-category__title'><li>화학 제품</li></Link>
            <Link href='/parts/category/2514' className='all-category__content-hover all-category__title'><li>레이블 및 산업용 경고 신호</li></Link>
            <Link href='/parts/category/2515' className='all-category__content-hover all-category__title'><li>디스펜서 및 액체 용기</li></Link>
            <Link href='/parts/category/2516' className='all-category__content-hover all-category__title'><li>프로토타이핑 제품</li></Link>
            <Link href='/parts/category/2517' className='all-category__content-hover all-category__title'><li>납땜</li></Link>
            <Link href='/parts/category/2518' className='all-category__content-hover all-category__title'><li>보관 박스 및 케이스</li></Link>
            <Link href='/parts/category/2519' className='all-category__content-hover all-category__title'><li>도구</li></Link>
            <Link href='/parts/category/2520' className='all-category__content-hover all-category__title'><li>하드웨어, 패스너</li></Link>
            <Link href='/parts/category/2521' className='all-category__content-hover all-category__title'><li>회선 보호, 분배, 백업</li></Link>
            <Link href='/parts/category/2522' className='all-category__content-hover all-category__title'><li>자기 - 변압기, 인덕터 부품</li></Link>
            <Link href='/parts/category/2523' className='all-category__content-hover all-category__title'><li>메모리 카드, 모듈</li></Link>
            <Link href='/parts/category/2524' className='all-category__content-hover all-category__title'><li>모터, 솔레노이드, 구동기 기판/모듈</li></Link>
            <Link href='/parts/category/2525' className='all-category__content-hover all-category__title'><li>네트워킹 솔루션</li></Link>
            <Link href='/parts/category/2526' className='all-category__content-hover all-category__title'><li>광학 검사 장비</li></Link>
            <Link href='/parts/category/2527' className='all-category__content-hover all-category__title'><li>정전기 제어, ESD, 클린룸 제품</li></Link>
            <Link href='/parts/category/2528' className='all-category__content-hover all-category__title'><li>테이브, 접착제, 소재</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/14' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate13.png'/>내장형 솔루션</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1410' className='all-category__content-hover all-category__title'><li>오디오 모듈</li></Link>
            <Link href='/parts/category/1411' className='all-category__content-hover all-category__title'><li>컴퓨팅</li></Link>
            <Link href='/parts/category/1412' className='all-category__content-hover all-category__title'><li>데이터 변환 모듈</li></Link>
            <Link href='/parts/category/1413' className='all-category__content-hover all-category__title'><li>디스플레이 모듈</li></Link>
            <Link href='/parts/category/1414' className='all-category__content-hover all-category__title'><li>에너지 하베스팅 모듈</li></Link>
            <Link href='/parts/category/1415' className='all-category__content-hover all-category__title'><li>엔지니어링 툴</li></Link>
            <Link href='/parts/category/1416' className='all-category__content-hover all-category__title'><li>이더넷 및 통신 모듈</li></Link>
            <Link href='/parts/category/1417' className='all-category__content-hover all-category__title'><li>인터페이스 모듈</li></Link>
            <Link href='/parts/category/1418' className='all-category__content-hover all-category__title'><li>메모리 및 데이터 스토리지</li></Link>
            <Link href='/parts/category/1419' className='all-category__content-hover all-category__title'><li>모듈 부속품</li></Link>
            <Link href='/parts/category/1420' className='all-category__content-hover all-category__title'><li>기타 모듈</li></Link>
            <Link href='/parts/category/1421' className='all-category__content-hover all-category__title'><li>전원 관리 모듈</li></Link>
            <Link  className='all-category__title'><li>센서 모듈</li></Link>
            <Link href='/parts/category/1423' className='all-category__content-hover all-category__title'><li>소프트웨어</li></Link>
            <Link href='/parts/category/1424' className='all-category__content-hover all-category__title'><li>비디오 모듈</li></Link>
            <Link href='/parts/category/1425' className='all-category__content-hover all-category__title'><li>무선 및 RF 모듈</li></Link>
            <Link href='/parts/category/1426' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            
            <Link href='/parts/category/16' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate14.png'/>개발 도구</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1610' className='all-category__content-hover all-category__title'><li>아날로그 및 디지털 IC 개발 도구</li></Link>
            <Link className='all-category__title'><li>통신 개발 도구</li></Link>
            <Link href='/parts/category/1612' className='all-category__content-hover all-category__title'><li>개발 소프트웨어</li></Link>
            <Link href='/parts/category/1613' className='all-category__content-hover all-category__title'><li>디스플레이 개발 툴</li></Link>
            <Link href='/parts/category/1614' className='all-category__content-hover all-category__title'><li>내장 프로세서 개발 키트</li></Link>
            <Link  className='all-category__title'><li>내장 도구 및 액세서리</li></Link>
            <Link href='/parts/category/1616' className='all-category__content-hover all-category__title'><li>광섬유 개발 도구</li></Link>
            <Link href='/parts/category/1617' className='all-category__content-hover all-category__title'><li>LED 조명 개발 툴</li></Link>
            <Link href='/parts/category/1618' className='all-category__content-hover all-category__title'><li>메모리 IC 개발 툴</li></Link>
            <Link  className='all-category__title'><li>옵토일렉트로닉 개발 도구</li></Link>
            <Link href='/parts/category/1620' className='all-category__content-hover all-category__title'><li>전원 관리 IC 개발 도구</li></Link>
            <Link href='/parts/category/1621' className='all-category__content-hover all-category__title'><li>프로그램 가능 논리 IC 개발 툴</li></Link>
            <Link href='/parts/category/1622' className='all-category__content-hover all-category__title'><li>RF / 무선 개발 툴</li></Link>
            <Link href='/parts/category/1623' className='all-category__content-hover all-category__title'><li>보안 / 인증 개발 툴</li></Link>
           <Link href='/parts/category/1624' className='all-category__content-hover all-category__title'> <li>센서 개발 툴</li></Link>
            <Link href='/parts/category/1625' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/1626' className='all-category__content-hover all-category__title'><li>평가/개발 기판 및 키트</li></Link>
            <Link href='/parts/category/1627' className='all-category__content-hover all-category__title'><li>평가 기판</li></Link>
            <Link href='/parts/category/1628' className='all-category__content-hover all-category__title'><li>프로그래밍 장치, 에뮬레이터 및 디버거</li></Link>
            <Link href='/parts/category/1629' className='all-category__content-hover all-category__title'><li>프로그래밍 어댑터, 소켓</li></Link>
            <Link href='/parts/category/1630' className='all-category__content-hover all-category__title'><li>소프트웨어</li></Link>
            <Link  className='all-category__title'><li>UV 이레이저</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/15' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate15.png'/>인클로져</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1510' className='all-category__content-hover all-category__title'><li>인클로저, 박스 및 케이스</li></Link>
            <Link href='/parts/category/1511' className='all-category__content-hover all-category__title'><li>랙 및 캐비닛</li></Link>
            <Link href='/parts/category/1512' className='all-category__content-hover all-category__title'><li>표준 전기</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/17' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate16.png'/>산업자동화</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/1710' className='all-category__content-hover all-category__title'><li>컨트롤러</li></Link>
            <Link href='/parts/category/1711' className='all-category__content-hover all-category__title'><li>카운터 및 타코미터</li></Link>
            <Link  className=' all-category__title'><li>산업용 전력</li></Link>
            <Link  className='all-category__title'><li>산업용 계전기 및 솔레노이드</li></Link>
            <Link  className=' all-category__title'><li>산업용 센서</li></Link>
            <Link  className='all-category__title'><li>산업용 스위치</li></Link>
            <Link  className='all-category__title'><li>산업용 터미널 블록</li></Link>
            <Link href='/parts/category/1717' className='all-category__content-hover all-category__title'><li>산업용 장비</li></Link>
            <Link href='/parts/category/1718' className='all-category__content-hover all-category__title'><li>산업용 장비</li></Link>
            <Link href='/parts/category/1719' className='all-category__content-hover all-category__title'><li>타이머</li></Link>
            <Link href='/parts/category/1720' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link  className='all-category__title'><li>캠 포지셔너</li></Link>
            <Link href='/parts/category/1722' className='all-category__content-hover all-category__title'><li>인간 기계 간 인터페이스(HMI)</li></Link>
            <Link  className=' all-category__title'><li>조명 제어</li></Link>
            <Link href='/parts/category/1724' className='all-category__content-hover all-category__title'><li>액체 여과</li></Link>
            <Link href='/parts/category/1725' className='all-category__content-hover all-category__title'><li>기계 안전 - 레이저 스캐너</li></Link>
            <Link href='/parts/category/1726' className='all-category__content-hover all-category__title'><li>머신 비전 - 부속품</li></Link>
            <Link href='/parts/category/1727' className='all-category__content-hover all-category__title'><li>모니터 - 전류/전압 트랜스듀서</li></Link>
            <Link href='/parts/category/1728' className='all-category__content-hover all-category__title'><li>패널 미터</li></Link>
            <Link href='/parts/category/1729' className='all-category__content-hover all-category__title'><li>공압, 유압</li></Link>
            <Link href='/parts/category/1730' className='all-category__content-hover all-category__title'><li>보호 계전기 및 시스템</li></Link>
            <Link href='/parts/category/1731' className='all-category__content-hover all-category__title'><li>특수</li></Link>
            <Link href='/parts/category/1732' className='all-category__content-hover all-category__title'><li>적층식 타워 조명 및 부품</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/24' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate17.png'/>열관리</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2410' className='all-category__content-hover all-category__title'><li>팬 및 송풍기</li></Link>
            <Link href='/parts/category/2411' className='all-category__content-hover all-category__title'><li>히트 싱크</li></Link>
            <Link href='/parts/category/2412' className='all-category__content-hover all-category__title'><li>히트 싱크 - LED</li></Link>
            <Link  className=' all-category__title'><li>온도 센서</li></Link>
            <Link href='/parts/category/2414' className='all-category__content-hover all-category__title'><li>열 컷오프</li></Link>
            <Link href='/parts/category/2415' className='all-category__content-hover all-category__title'><li>열 인터페이스 제품</li></Link>
            <Link href='/parts/category/2416' className='all-category__content-hover all-category__title'><li>열 기판 - MCPCB</li></Link>
            <Link  className='all-category__title'><li>서미스터</li></Link>
            <Link href='/parts/category/2418' className='all-category__content-hover all-category__title'><li>열전기</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/27' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate18.png'/>컴퓨터장비</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2710' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/2711' className='all-category__content-hover all-category__title'><li>어댑터 카드</li></Link>
            <Link href='/parts/category/2712' className='all-category__content-hover all-category__title'><li>어댑터, 컨버터</li></Link>
            <Link href='/parts/category/2713' className='all-category__content-hover all-category__title'><li>브라켓</li></Link>
            <Link href='/parts/category/2714' className='all-category__content-hover all-category__title'><li>카메라, 프로젝터</li></Link>
            <Link href='/parts/category/2715' className='all-category__content-hover all-category__title'><li>컴퓨터 마우스, 트랙볼</li></Link>
            <Link href='/parts/category/2716' className='all-category__content-hover all-category__title'><li>데스크톱 조이스틱, 시뮬레이션 제품</li></Link>
            <Link href='/parts/category/2717' className='all-category__content-hover all-category__title'><li>키보트</li></Link>
            <Link href='/parts/category/2718' className='all-category__content-hover all-category__title'><li>KVM 스위치(키보드 비디오 마우스)</li></Link>
            <Link href='/parts/category/2719' className='all-category__content-hover all-category__title'><li>KVM 스위치(키보드 비디오 마우스) - 케이블</li></Link>
            <Link  className='all-category__title'><li>자기 스트립, 스마트 카드 판독기</li></Link>
            <Link  className=' all-category__title'><li>메모리 카드 판독기</li></Link>
            <Link href='/parts/category/2722' className='all-category__content-hover all-category__title'><li>모니터</li></Link>
            <Link href='/parts/category/2723' className='all-category__content-hover all-category__title'><li>프린터, 레이블 메이커</li></Link>
            <Link href='/parts/category/2724' className='all-category__content-hover all-category__title'><li>개인 필터, 스크린 보호기</li></Link>
            <Link  className=' all-category__title'><li>서버 가속화 카드</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/28' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate19.png'/>키트</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2810' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/2811' className='all-category__content-hover all-category__title'><li>오디오 키트</li></Link>
            <Link href='/parts/category/2812' className='all-category__content-hover all-category__title'><li>케이블 조립품</li></Link>
            <Link href='/parts/category/2813' className='all-category__content-hover all-category__title'><li>케이블, 와이어 - 단일 전도체</li></Link>
            <Link href='/parts/category/2814' className='all-category__content-hover all-category__title'><li>커패시터 키트</li></Link>
            <Link  className='all-category__title'><li>회로 보호 - 모음 키트</li></Link>
           <Link href='/parts/category/2816' className='all-category__content-hover all-category__title'> <li>회로 보호 - 퓨즈</li></Link>
            <Link href='/parts/category/2817' className='all-category__content-hover all-category__title'><li>회로 보호 - TVS 다이오드</li></Link>
            <Link href='/parts/category/2818' className='all-category__content-hover all-category__title'><li>커넥터 어댑터 키트</li></Link>
            <Link href='/parts/category/2819' className='all-category__content-hover all-category__title'><li>커넥터 키트</li></Link>
            <Link  className=' all-category__title'><li>수정 키트</li></Link>
            <Link href='/parts/category/2821' className='all-category__content-hover all-category__title'><li>이산 소자 모음 키트</li></Link>
            <Link href='/parts/category/2822' className='all-category__content-hover all-category__title'><li>EMI, 필터 키트</li></Link>
            <Link href='/parts/category/2823' className='all-category__content-hover all-category__title'><li>광섬유 키트</li></Link>
            <Link href='/parts/category/2824' className='all-category__content-hover all-category__title'><li>하드웨어 키트</li></Link>
            <Link href='/parts/category/2825' className='all-category__content-hover all-category__title'><li>열 수축 튜브 키트</li></Link>
            <Link href='/parts/category/2826' className='all-category__content-hover all-category__title'><li>인덕터 키트</li></Link>
            <Link href='/parts/category/2827' className='all-category__content-hover all-category__title'><li>집적 회로(IC) 키트</li></Link>
            <Link  className=' all-category__title'><li>LED 키트</li></Link>
            <Link href='/parts/category/2829' className='all-category__content-hover all-category__title'><li>기타</li></Link>
            <Link  className='all-category__title'><li>광학 - 광도파관 키트</li></Link>
            <Link  className=' all-category__title'><li>전위차계 키트</li></Link>
            <Link href='/parts/category/2832' className='all-category__content-hover all-category__title'><li>시제품 제작용 기판, 조립 키트</li></Link>
            <Link href='/parts/category/2833' className='all-category__content-hover all-category__title'><li>저항기 키트</li></Link>
            <Link href='/parts/category/2834' className='all-category__content-hover all-category__title'><li>RF 차폐 키트</li></Link>
            <Link href='/parts/category/2835' className='all-category__content-hover all-category__title'><li>센서 키트</li></Link>
            <Link href='/parts/category/2836' className='all-category__content-hover all-category__title'><li>정전기 제어 제품</li></Link>
            <Link  className=' all-category__title'><li>스위치 키트</li></Link>
            <Link  className=' all-category__title'><li>테이프 키트</li></Link>
            <Link href='/parts/category/2839' className='all-category__content-hover all-category__title'><li>서미스터 키트</li></Link>
            <Link href='/parts/category/2840' className='all-category__content-hover all-category__title'><li>변압기 키트</li></Link>
            <Link href='/parts/category/2841' className='all-category__content-hover all-category__title'><li>전선 및 케이블 타이 키트</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/29' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate20.png'/>메이커/DIY, 교육용</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/2910' className='all-category__content-hover all-category__title'><li>책, 미디어</li></Link>
            <Link href='/parts/category/2911' className='all-category__content-hover all-category__title'><li>교육용 키트</li></Link>
            <Link href='/parts/category/2912' className='all-category__content-hover all-category__title'><li>가제트, 기즈모</li></Link>
            <Link  className='all-category__title'><li>시제품 제작, 제조</li></Link>
            <Link href='/parts/category/2914' className='all-category__content-hover all-category__title'><li>로봇 공학 키트</li></Link>
            <Link href='/parts/category/2915' className='all-category__content-hover all-category__title'><li>웨어러블</li></Link>
            <Link  className='all-category__title'><li>3D 프린터</li></Link>
            <Link href='/parts/category/2917' className='all-category__content-hover all-category__title'><li>3D 인쇄 부속품</li></Link>
            <Link href='/parts/category/2918' className='all-category__content-hover all-category__title'><li>3D 프린팅 필라멘트</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/30' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate21.png'/>시제품 제작, 제조 제품</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/3010' className='all-category__content-hover all-category__title'><li>부속품</li></Link>
            <Link href='/parts/category/3011' className='all-category__content-hover all-category__title'><li>어댑터, 브레이크아웃 기판</li></Link>
            <Link href='/parts/category/3012' className='all-category__content-hover all-category__title'><li>카드 확장기</li></Link>
            <Link href='/parts/category/3013' className='all-category__content-hover all-category__title'><li>코팅, 그리스, 수리</li></Link>
            <Link href='/parts/category/3014' className='all-category__content-hover all-category__title'><li>드릴 비트, 엔드밀</li></Link>
            <Link href='/parts/category/3015' className='all-category__content-hover all-category__title'><li>에칭/조립 장비</li></Link>
            <Link href='/parts/category/3016' className='all-category__content-hover all-category__title'><li>점퍼 와이어</li></Link>
            <Link href='/parts/category/3017' className='all-category__content-hover all-category__title'><li>PCB 라우터, 밀링 머신</li></Link>
            <Link href='/parts/category/3018' className='all-category__content-hover all-category__title'><li>유공형 프로토타입 기판</li></Link>
            <Link href='/parts/category/3019' className='all-category__content-hover all-category__title'><li>무공형 프로토타입 기판</li></Link>
            <Link href='/parts/category/3020' className='all-category__content-hover all-category__title'><li>무납땜 브레드 기판</li></Link>
          </SimpleGrid>
        </Stack>

        <Box bg="#EAEBEC" w="1000px" p={4} color="#333">
          <Heading as="h4" size="md">
            <Link href='/parts/category/31' className='all-category__title-hover all-category__title' ><Image className='all-category__img' src='/images/category/cate22.png'/>미분류 부품</Link>
          </Heading>
        </Box>

        <Stack
          direction="row"
          spacing={20}
          borderBottom="1px"
          borderColor="#EAEBEC"
          fontSize={12}
        >
          <SimpleGrid columns={[2, null, 3]} spacing="20px" w="100%" p="5">
            <Link href='/parts/category/3110' className='all-category__content-hover all-category__title'><li>기타</li></Link>
            <Link href='/parts/category/3111' className='all-category__content-hover all-category__title'><li>미분류 부품</li></Link>
          </SimpleGrid>
        </Stack>
      </Box>
    </BaseLayout>
  );
}
