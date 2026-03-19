import { Box, Text, Center, Heading, Flex } from "@chakra-ui/react";
import BaseLayout from "../../../components/base_layout_global";

export default function PolicyPrivacy() {
  return (
    <BaseLayout>
      <Box className="base_container" id="policy">
        <Box className="center">
          <Flex
            color="white"
            templateRows="repeat(2, 1fr)"
            templateColumns="repeat(5, 1fr)"
            gap={4}
          >
            <Center
              bg="white"
              w="100%"
              h=""
              color="#555"
              mt="10"
              className="service-body"
            >
              {/* Alert/Notification Box */}
              <Box
                width="100%"
                border="1px solid #e2e8f0"
                borderRadius="md"
                p={4}
                mb={6}
                display="flex"
                alignItems="center"
                bg="#f8f9fa"
              >
                <Box
                  as="span"
                  mr={3}
                  display="inline-flex"
                  alignItems="center"
                  justifyContent="center"
                  borderRadius="full"
                  bg="#000"
                  color="#fff"
                  w="24px"
                  h="24px"
                  fontSize="sm"
                  fontWeight="bold"
                >
                  i
                </Box>
                <Text fontSize="sm" fontWeight="medium">
                  We're updating the OnDaParts Terms of Service. Changes
                  regarding the number of active browsers or sessions will take
                  effect on April 4th, 2025.
                </Text>
              </Box>

              {/* Privacy Policy Main Title */}
              <Heading
                as="h1"
                className="main-title"
                fontSize="6xl"
                fontWeight="bold"
                mb="10"
                textAlign="center"
                width="100%"
                sx={{
                  fontSize: "calc(2.5rem + 2vw)", // 반응형으로 더 큰 크기 설정
                  letterSpacing: "0.05em",
                }}
              >
                Terms of Service
              </Heading>
              {/* General Terms Section */}
              <Heading className="service-title">General Terms</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  PLEASE READ THESE TERMS OF SERVICE CAREFULLY AS THEY CONTAIN
                  IMPORTANT INFORMATION REGARDING YOUR LEGAL RIGHTS, REMEDIES
                  AND OBLIGATIONS. THESE INCLUDE VARIOUS LIMITATIONS AND
                  EXCLUSIONS, A CLAUSE THAT GOVERNS THE JURISDICTION AND VENUE
                  OF DISPUTES, AND OBLIGATIONS TO COMPLY WITH APPLICABLE LAWS
                  AND REGULATIONS.
                </Text>
                <Text className="service-box-title">
                  If you are using the Site, or Services, you are contracting
                  with Partsgo, Co., LTD. with respect to use of the OnDaParts
                  Site, Application or Services. OnDaParts provides an online
                  platform that connects Sellers who produce or trade goods,
                  products, commodities, by-products or physical assets, with
                  buyers who request for quotations and sellers information
                  (collectively, the "Services"), which Services are accessible
                  at{" "}
                  <a
                    href="https://www.ondaparts.com"
                    style={{ color: "#0066cc", textDecoration: "underline" }}
                  >
                    https://www.ondaparts.com
                  </a>{" "}
                  and any other websites through which OnDaParts makes the
                  Services available (collectively, the "Site") and as
                  applications for mobile devices (the "Application"). By using
                  the Site or Application, you agree to comply with and be
                  legally bound by the terms and conditions of these Terms of
                  Service ("Terms"), whether or not you become a registered user
                  of the Services. These Terms govern your access to and use of
                  the Site, Application and Services and all Collective Content
                  (defined below), and your participation in the Referral
                  Program (defined below) and constitute a binding legal
                  agreement between you and OnDaParts. Please also read
                  carefully our Privacy Policy at
                  <a
                    href="https://www.ondaparts.com/en/policy/privacy"
                    style={{ color: "#0066cc", textDecoration: "underline" }}
                  >
                    https://www.ondaparts.com/en/policy/privacy
                  </a>
                  . If you do not agree to any of our updated Terms and no
                  longer want to use our services, you can delete your account
                  at any time through contact support. Once your account is
                  terminated, you have no right to obtain information from or
                  otherwise continue using the Site, Application or Services.
                  Failure to use the Site, Application or Services in accordance
                  with these Terms may subject you to civil and criminal
                  penalties.
                </Text>
                <Text className="service-box-title">
                  THE SITE, APPLICATION AND SERVICES COMPRISE AN ONLINE PLATFORM
                  THROUGH WHICH A sellers MAY CREATE LISTINGS FOR CONNECTIONS
                  AND BUYERS MAY LEARN ABOUT AND REQUEST FOR SOURCING DIRECTLY
                  WITH THE Sellers. YOU UNDERSTAND AND AGREE THAT ONDAPARTS IS
                  NOT A PARTY TO ANY AGREEMENTS ENTERED INTO BETWEEN BUYERS AND
                  Sellers, NOR IS ONDAPARTS AN AGENT, ADVISOR, BROKER OR
                  INSURER. ONDAPARTS HAS NO CONTROL OVER THE CONDUCT OF Sellers,
                  BUYERS AND OTHER USERS OF THE SITE, APPLICATION AND SERVICES
                  OR ANY SALE AND PURCHASE, AND DISCLAIMS ALL LIABILITY IN THIS
                  REGARD TO THE MAXIMUM EXTENT PERMITTED BY LAW.
                </Text>
                <Text className="service-box-title">
                  You agree that (a) you will not copy, reproduce, download,
                  re-publish, sell, distribute or resell any Services or any
                  information, text, images, graphics, video clips, sound,
                  directories, files, databases or listings, etc available on or
                  through the Site (the "Site Content"), and (b) you will not
                  copy, reproduce, download, compile or otherwise use any Site
                  Content for the purposes of operating a business that competes
                  with OnDaParts, or otherwise commercially exploiting the Site
                  Content. Systematic retrieval of Site Content from the Site to
                  create or compile, directly or indirectly, a collection,
                  compilation, database or directory (whether through robots,
                  spiders, automatic devices or manual processes) without
                  written permission from OnDaParts is prohibited. Use of any
                  content or materials on the Site for any purpose not expressly
                  permitted in the Terms is prohibited.
                </Text>
                <Text className="service-box-title">
                  "OnDaParts Content" shall mean the Site, and all content,
                  information, applications, texts, images, links, sounds,
                  graphics, videos, software and other materials displayed or
                  made available on the Site, and all files within and
                  attachments transmitted through the Site and all data within
                  such files and attachments, but excluding Third Party Content.
                </Text>
                <Text className="service-box-title">
                  "Third Party Content" shall mean those content, information,
                  applications, texts, images, links, sounds, graphics, videos,
                  software and other materials displayed in or made available in
                  or through, included in, posted through, or linked through,
                  the Site (including all files within and attachments
                  transmitted through the Site and all data within such files
                  and attachments), which are submitted by, originate from, are
                  provided by, are obtained from or pertain to third party
                  websites or other third parties, and in or to which the
                  Intellectual Property Rights are not owned by members of the
                  Partsgo Group.
                </Text>
                <Text className="service-box-title">
                  "Buyer" means a registered user who can immediately access and
                  use the Purchase menu upon registration. Buyers can make
                  inquiries and request quotations for electronic parts.
                </Text>
                <Text className="service-box-title">
                  "Seller" means a user who must complete an approval process
                  after registration by submitting business cards, Quality
                  Certification, Testing Capability, and other required
                  information. Once approved, Sellers gain access to the Sales,
                  Inventory, and Marketplace features of the platform.
                </Text>
                <Text className="service-box-title">
                  "Purchase" means the menu accessible to Buyers immediately
                  after registration, where they can request quotations, receive
                  price offers, add items to shopping cart, and complete payment
                  transactions for electronic parts.
                </Text>
                <Text className="service-box-title">
                  "Sales" means the menu accessible to approved Sellers, where
                  they can receive quotation requests from Buyers and respond
                  with price quotes and product information.
                </Text>
                <Text className="service-box-title">
                  "Inventory" means the menu accessible to approved Sellers,
                  where they can upload, manage, and organize their electronic
                  parts inventory. Sellers can control which items are displayed
                  or hidden on the Marketplace.
                </Text>
                <Text className="service-box-title">
                  "Marketplace" means the electronic parts trading platform
                  section of OnDaParts where approved Sellers' visible inventory
                  is displayed, and Buyers can browse available parts, add them
                  to RFQ Cart, and submit quotation requests.
                </Text>

                <Text className="service-box-title">
                  Entire Agreement: This Agreement supersedes any and all
                  agreements, either oral or written, between the parties hereto
                  with respect to the rendering of Services by the Company to
                  the Buyer, contains all of the agreements between the parties
                  with respect to the rendering of such service, and governs any
                  Schedules subsequently entered into between the Buyer and the
                  Company. Both parties agree that no representations,
                  inducements, promises, or agreements (oral or otherwise) have
                  been made by any party or anyone acting on behalf of any
                  party, which are not embodied herein; and that no other
                  agreement, statement, or promise not contained herein shall be
                  valid or binding. Any modification of this Agreement will be
                  effective only if it is in writing and signed by both parties.
                  Should there be a conflict between the terms and conditions
                  expressed herein and any Schedule(s) relating to this
                  Agreement, then the terms and conditions detailed in the
                  relevant Schedule will prevail.
                </Text>
                <Text className="service-box-title">
                  This Agreement shall be governed by the laws of Republic of
                  Korea without regard to conflicts of laws. The parties hereto
                  agree that any dispute or controversy arising out of, relating
                  to or concerning any interpretation, construction, performance
                  or breach of this Agreement, shall be settled by arbitration
                  to be held in Seoul. The Arbitrator may grant injunctions or
                  other relief in such dispute or controversy. The decision of
                  the arbitrator will be final, conclusive and binding on the
                  parties to the arbitration. Judgment may be entered on the
                  arbitrator's decision in any court having jurisdiction. The
                  parties shall each pay one-half of the costs and expenses of
                  such arbitration, and each shall separately pay its counsel
                  fees and expenses.
                </Text>
                <Text className="service-box-title">
                  All references to "you" or "your," as applicable, mean the
                  person who accesses, uses, and/or participates in the Site in
                  any manner, and each of your heirs, assigns, and successors.
                  If you use the Site on behalf of an entity, you represent and
                  warrant that you have the authority to bind that entity, your
                  acceptance of the Terms will be deemed an acceptance by that
                  entity, and "you" and "your" herein shall refer to that
                  entity, its directors, officers, employees, and agents.
                </Text>
              </Box>

              {/* User's Representation Section */}
              <Heading className="service-title">USER'S REPRESENTATION</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  You understand and agree that you are solely responsible for
                  compliance with any and all laws, rules, regulations that may
                  apply to your use of the Site, Application, Services and
                  Collective Content. In connection with your use of the Site,
                  Application, Services and Collective Content, you may not and
                  you agree that you will not:
                </Text>
                <Text className="service-box-title">
                  violate any local, state, provincial, national, or other law
                  or regulation, or any order of a court;
                </Text>
                <Text className="service-box-title">
                  use manual or automated software, devices, scripts, robots,
                  backdoors or other means or processes to access, "scrape,"
                  "crawl" or "spider" any web pages or other services contained
                  in the Site, Application, Services or Collective Content;
                </Text>
                <Text className="service-box-title">
                  access or use our Site, Application, or Services to use,
                  expose, or allow to be used or exposed, any OnDaParts Content:
                  (i) that is not publicly displayed by OnDaParts in its search
                  results pages or listing pages before a service is confirmed;
                  (ii) in any way that is inconsistent with the OnDaParts
                  Privacy Policy or Terms of Service; or (iii) in any way that
                  otherwise violates the privacy rights or any other rights of
                  OnDaParts's users or any other third party;
                </Text>
                <Text className="service-box-title">
                  use the Site, Application, Services or Collective Content for
                  any commercial or other purposes that are not expressly
                  permitted by these Terms;
                </Text>
                <Text className="service-box-title">
                  copy, store or otherwise access or use any information
                  contained on the Site, Application, Services or Collective
                  Content for purposes not expressly permitted by these Terms;
                </Text>
                <Text className="service-box-title">
                  infringe the rights of any person or entity, including without
                  limitation, their intellectual property, privacy, publicity or
                  contractual rights;
                </Text>
                <Text className="service-box-title">
                  use our Site, Application, Services or Collective Content in
                  connection with the distribution of unsolicited commercial
                  email ("spam") or advertisements unrelated to electronic parts
                  and components;
                </Text>
                <Text className="service-box-title">
                  register for more than one OnDaParts Account or register for
                  an OnDaParts Account on behalf of an individual other than
                  yourself;
                </Text>
                <Text className="service-box-title">
                  recruit or otherwise solicit any Member to join third-party
                  services or websites that are competitive to OnDaParts,
                  without OnDaParts's prior written approval;
                </Text>
                <Text className="service-box-title">
                  impersonate any person or entity, or falsify or otherwise
                  misrepresent yourself or your affiliation with any person or
                  entity;
                </Text>
                <Text className="service-box-title">
                  use automated scripts to collect information from or otherwise
                  interact with the Site, Application, Services or Collective
                  Content;
                </Text>
                <Text className="service-box-title">
                  use the Site, Application, Services or Collective Content to
                  find a buyer or seller, in order to circumvent the obligation
                  to pay any Service Fees related to OnDaParts's provision of
                  the Services or for any other reasons;
                </Text>
                <Text className="service-box-title">
                  post, upload, publish, submit or transmit any Content that:
                  (i) infringes, misappropriates or violates a third party's
                  patent, copyright, trademark, trade secret, moral rights or
                  other intellectual property rights, or rights of publicity or
                  privacy; (ii) violates, or encourages any conduct that would
                  violate, any applicable law or regulation or would give rise
                  to civil liability; (iii) is fraudulent, false, misleading or
                  deceptive; (iv) promotes illegal or harmful activities or
                  substances;
                </Text>
                <Text className="service-box-title">
                  systematically retrieve data or other content from our Site,
                  Application or Services to create or compile, directly or
                  indirectly, in single or multiple downloads, a collection,
                  compilation, database, directory or the like, whether by
                  manual methods, through the use of bots, crawlers, or spiders,
                  or otherwise;
                </Text>
                <Text className="service-box-title">
                  use, display, mirror or frame the Site, Application, Services
                  or Collective Content, or any individual element within the
                  Site, Application, Services or Collective Content, OnDaParts's
                  name, any OnDaParts trademark, logo or other proprietary
                  information, or the layout and design of any page or form
                  contained on a page in the Site, Application or Services,
                  without OnDaParts's express written consent;
                </Text>
                <Text className="service-box-title">
                  avoid, bypass, remove, deactivate, impair, descramble, or
                  otherwise circumvent any technological measure implemented by
                  OnDaParts or any of OnDaParts's providers or any other third
                  party (including another user) to protect the Site, Services,
                  Application or Collective Content; or
                </Text>
                <Text className="service-box-title">
                  advocate, encourage, or assist any third party in doing any of
                  the foregoing.
                </Text>
                <Text className="service-box-title">
                  OnDaParts has the right to investigate and prosecute
                  violations of any of the above to the fullest extent of the
                  law. OnDaParts may access, preserve and disclose any of your
                  information if we are required to do so by law, or if we
                  believe in good faith that it is reasonably necessary to (i)
                  respond to claims asserted against OnDaParts or to comply with
                  legal process (for example, subpoenas or warrants), (ii)
                  enforce or administer our agreements with users, such as these
                  Terms and the OnDaParts Finder Guarantee, (iii) for fraud
                  prevention, risk assessment, investigation, customer support,
                  product development and de-bugging purposes, or (iv) protect
                  the rights, property or safety of OnDaParts, its users, or
                  members of the public. You acknowledge that OnDaParts has no
                  obligation to monitor your access to or use of the Site,
                  Application, Services or Collective Content or to review or
                  edit any Member Content, but has the right to do so for the
                  purpose of operating and improving the Site, Application and
                  Services (including without limitation for fraud prevention,
                  risk assessment, investigation and customer support purposes),
                  to ensure your compliance with these Terms, to comply with
                  applicable law or the order or requirement of a court,
                  administrative agency or other governmental body, to respond
                  to content that it determines is otherwise objectionable or as
                  set forth in these Terms. OnDaParts reserves the right, at any
                  time and without prior notice, to remove or disable access to
                  any Collective Content that OnDaParts, at its sole discretion,
                  considers to be objectionable for any reason, in violation of
                  these Terms or otherwise harmful to the Site, Application or
                  Services.
                </Text>
              </Box>

              {/* The Number of Browsers or Sessions Section */}
              <Heading className="service-title">
                THE NUMBER OF BROWSERS OR SESSIONS
              </Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  To ensure fair and consistent access to our services, each
                  user account is limited to one active browser or session at a
                  time. This means that even if you use the same device,
                  switching between browsers (e.g., Chrome to Safari) will log
                  you out of the previous session.
                </Text>
              </Box>

              {/* Member's Representation Section */}
              <Heading className="service-title">
                MEMBER'S REPRESENTATION
              </Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  Once you register on the Site, you will be become a Member.
                  Member represents that you have a full authority to accept the
                  Terms of Service and that all the information that you submit
                  during the registration process is true and accurate and also
                  you will keep all the information current and updated upon any
                  change.
                </Text>
                <Text className="service-box-title">
                  Each Member represents and warrants that 1) any information
                  that you submit, display and post does not violate or infringe
                  copyrights, patents, trademarks or any other proprietary
                  rights of others; 2) you have a right to sell or purchase for
                  items that you post, make quotations on, make inquiries of. If
                  you make quotations on the items that you don't have a right
                  to sell, distribute or make inquiries on the items that you
                  don't have a right to purchase or don't have a clear
                  representation of the buyer who wants to purchase, your
                  account shall be removed and be deemed to be fraudulent; 3)
                  all the information that you submit is true, lawful and
                  accurate
                </Text>
                <Text className="service-box-title">
                  OnDaParts reserves the right in our sole discretion to remove,
                  modify or reject any User Content that you submit to, post or
                  display on the Site which we reasonably believe is unlawful,
                  violates the Terms, could subject OnDaParts or our affiliates
                  to liability, or is otherwise found inappropriate in
                  OnDaParts's sole discretion.
                </Text>
              </Box>

              {/* Accuracy of Data Section */}
              <Heading className="service-title">ACCURACY OF DATA</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  While we endeavour to ensure that the information on the Site
                  is correct, we do not warrant the accuracy and completeness of
                  the material on the Site. We may make changes to the material
                  on the Site, at any time without notice. The material on the
                  Site may be out of date, and we make no commitment to update
                  such material.
                </Text>
              </Box>

              {/* Exclusion of Representations and Warranties Section */}
              <Heading className="service-title">
                EXCLUSION OF REPRESENTATIONS AND WARRANTIES
              </Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  Information displayed on the Site may be from a variety of
                  sources. All data and/or information (including Collective
                  Content) contained in the Site is provided for informational
                  purposes only.
                </Text>
                <Text className="service-box-title">
                  This Website and the Collective Content are made available "as
                  is" and "as available", without any representation or warranty
                  of any kind, whether express, implied or statutory, given by
                  OnDaParts and/or other relevant members of OnDaParts in
                  conjunction with the Site and the Collective Content,
                  including but not limited to:
                </Text>
                <Text className="service-box-title">
                  a description or reference to a product or service in the Site
                  (including any description or reference via hyperlink) does
                  not imply endorsement by OnDaParts and/or other relevant
                  members of OnDaParts of that product or service;
                </Text>
                <Text className="service-box-title">
                  OnDaParts and/or other relevant members of OnDaParts do not
                  make any representation or warranty as to the quality,
                  accuracy, reliability, currency, suitability or lack of
                  defects or deficiencies of any third party websites, third
                  party information, data, instructions, functionalities,
                  features, services, products or other content (whether
                  provided or offered in or through such third party websites or
                  in or through the Site) and Third Party Content;
                </Text>
                <Text className="service-box-title">
                  OnDaParts and/or other relevant members of OnDaParts shall not
                  be liable or responsible for any defects, deficiencies,
                  errors, omissions or inaccuracies or any delays, defamation,
                  libel, slander, misrepresentation, falsehood, obscenity,
                  pornography, profanity, or any other objectionable, offensive,
                  indecent or illegal material contained in any third party
                  websites, third party information, data, instructions,
                  functionalities, features, services, products or other content
                  (whether provided or offered in or through such third party
                  websites or in or through the Site) and Third Party Content;
                  and
                </Text>
                <Text className="service-box-title">
                  any representation or warranty that the Site and/or any of the
                  Collective Content will be provided uninterrupted, secure or
                  free from errors, omissions, computer viruses or other
                  malicious, destructive or corrupting code, agent, program or
                  macros, or that any identified defect will be corrected;
                </Text>
                <Text className="service-box-title">
                  any representation or warranty of the security of any
                  Collective Content transmitted by or to Users through the
                  Site;
                </Text>
                <Text className="service-box-title">
                  any representation or warranty that the Collective Content
                  transmitted or received through the Site by Users will not be
                  accessed by unauthorized third parties and/or disclosed by
                  OnDaParts and/or other relevant members of OnDaParts or their
                  directors, officers, employees, representatives or agents to
                  third parties purporting to be such Users or purporting to act
                  under such Users' authority (and OnDaParts and/or other
                  relevant members of OnDaParts neither endorse nor assume any
                  responsibility for the contents of such Users' transmissions
                  or communications through the Site and such Users are solely
                  responsible therefor); and
                </Text>
                <Text className="service-box-title">
                  all representations and/or warranties, to the extent capable
                  of being excluded under applicable law, are hereby expressly
                  excluded by OnDaParts and/or other relevant members of
                  OnDaParts, their licensors, dealers, distributors,
                  representatives, agents, directors, officers and employees,
                  and all third parties (if any) involved in the creation,
                  production or delivery of the Site and/or any of the
                  Collective Content.
                </Text>
                <Text className="service-box-title">
                  In particular, but without prejudice to the generality of the
                  foregoing, OnDaParts and/or other relevant members of
                  OnDaParts, their licensors, dealers, distributors,
                  representatives, agents, directors, officers and employees,
                  and all third parties (if any) involved in the creation,
                  production or delivery of the Site and/or the Collective
                  Content, make no representations or warranties as to (and
                  Users assume the entire risk as to):
                </Text>
                <Text className="service-box-title">
                  anything contained in, the performance of, or the results that
                  may be obtained by using, the Site or any of the Collective
                  Content;
                </Text>
                <Text className="service-box-title">
                  the consequences in connection with the downloading,
                  installing or using of any of the Collective Content
                  transmitted through the Site;
                </Text>
                <Text className="service-box-title">
                  the quality, accuracy, reliability or suitability for any
                  purpose whatsoever of the Site or any of the Collective
                  Content; and
                </Text>
                <Text className="service-box-title">
                  the standing, credit or otherwise of any person or entity
                  mentioned in the Site or in any of the Collective Content.
                </Text>
              </Box>

              {/* Indemnification Section */}
              <Heading className="service-title">INDEMNIFICATION</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  You agree to release, defend, indemnify, and hold OnDaParts
                  and its affiliates and subsidiaries, and their officers,
                  directors, employees and agents, harmless from and against any
                  claims, liabilities, damages, losses, and expenses, including,
                  without limitation, reasonable legal and accounting fees,
                  arising out of or in any way connected with (a) your access to
                  or use of the Site, Services, or Collective Content or your
                  violation of these Terms; (b) your Member Content; (c) your
                  (i) interaction with any Member, (ii) choice of a seller or
                  buyer, or (iii) creation of a Listing; (d) the use, condition
                  or offering of an inquiry or offer, including but not limited
                  to any injuries, losses, or damages (compensatory, direct,
                  incidental, consequential or otherwise) of any kind arising in
                  connection with or as a result of using information obtained
                  from OnDaParts.
                </Text>
              </Box>

              {/* Severability Section */}
              <Heading className="service-title">SEVERABILITY</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  If any provision in these terms are held to be invalid, void,
                  or unenforceable, such provision (or the part of it that is
                  making it invalid, void or unenforceable) will be struck and
                  not affect the validity of and enforceability of the remaining
                  provisions.
                </Text>
              </Box>

              {/* Updates to the Terms Section */}
              <Heading className="service-title">UPDATES TO THE TERMS</Heading>
              <Box className="service-box">
                <Text className="service-box-title">
                  We reserve the right to modify these Terms at any time in
                  accordance with this provision. If we make changes to these
                  Terms, we will post the revised Terms on the Platform and
                  update the "Last Updated" date at the top of these Terms. We
                  will also provide you with notice of the modifications by
                  email at least thirty (30) days before the date they become
                  effective. If you disagree with the revised Terms, you may
                  terminate this Agreement with immediate effect. We will inform
                  you about your right to terminate the Agreement in the
                  notification email. If you do not terminate your Agreement
                  before the date the revised Terms become effective, your
                  continued access to or use of the Platform will constitute
                  acceptance of the revised Terms.
                </Text>
              </Box>
            </Center>
          </Flex>
        </Box>
      </Box>
    </BaseLayout>
  );
}
