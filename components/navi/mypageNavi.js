import {
  Box,
  Center,
  Heading,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from "@chakra-ui/react";
import Link from 'next/link'
import { useRouter } from 'next/router';


export default function MypageNavigation(){
  const { pathname } = useRouter();

  return(
     <Center w="200px" h="130px" bg="#ee3842" className="parent">
      <Breadcrumb
        w="110%"
        fontWeight="medium"
        fontSize="sm"
        mt="1"
        paddingBottom="4"
        className="children "
      >
        <BreadcrumbItem>
          <BreadcrumbLink href="/">Home</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="/mypage/orders">마이페이지</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage color="#ee3842" fontWeight="bold" >
          <BreadcrumbLink >
          {pathname === '/mypage/info' ? '회원정보 수정' 
          : pathname === '/mypage/orders' ? '주문내역' 
          : pathname === '/mypage/coupon' ? '쿠폰' 
          : pathname === '/mypage/point' ? '포인트' 
          : pathname === '/mypage/wishlist' ? '찜리스트' 
          : pathname === '/mypage/shipping' ? '배송지 관리'
          : null
        }
          </BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>
        <Heading as="h4" size="md" color="white" letterSpacing="-1px">
          마이페이지
        </Heading>
        <Box className="layout-category flex-center">
          <Box className="layout__category-box">
            <Link   href="/mypage/info" passHref>
              <span className={["cursor", pathname === "/mypage/info" ? 'clicked' :null].join(" ")}>회원정보 수정</span>
              </Link>
            <Link    href="/mypage/orders" passHref>
            <span className={["cursor", pathname === "/mypage/orders" ? 'clicked' :null].join(" ")}>주문내역</span>
            </Link>
            <Link  href="/mypage/shipping" passHref>
            <span className={["cursor", pathname === "/mypage/shipping" ? 'clicked' :null].join(" ")}>배송지 관리</span>
              </Link>
            <Link  href="/mypage/coupon" passHref>
            <span className={["cursor", pathname === "/mypage/coupon" ? 'clicked' :null].join(" ")} >쿠폰</span>
              </Link>
            <Link  href="/mypage/point" passHref>
            <span className={["cursor", pathname === "/mypage/point" ? 'clicked' :null].join(" ")}>포인트</span>

            </Link>
            <Link  href="/mypage/wishlist" passHref>
            <span className={["cursor", pathname === "/mypage/wishlist" ? 'clicked' :null].join(" ")}>찜리스트</span>

            </Link>
            <Link  href="/estimate/lists" passHref>
            <span className={"cursor"}>견적내역</span>
            </Link>
          </Box>
        </Box>
    
    </Center>
  )
}