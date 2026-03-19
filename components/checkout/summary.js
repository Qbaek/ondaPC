// ✅ 부모 컴포넌트에서 summaryActionMap을 전달한다고 가정합니다.
// 예: { BillingAddress: 'Update', ShippingMethod: 'Move', PaymentMethod: 'None' }

import {
  Box,
  Flex,
  Text,
  Button,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  Input,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import React, { useState, useEffect } from "react";
import AddressInput from "./addressinput";

export default function SummaryBox({
  data,
  steps,
  onUpdateBillingAddress,
  onUpdatePhone, // 🔹 새로 받기
  actionMap = {},
  language,
}) {
  const router = useRouter();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editTarget, setEditTarget] = useState(null);
  const [isPhoneModalOpen, setPhoneModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");

  // ✅ 라벨 번역 맵
  const labelMap = {
    Buyer: language === "kr" ? "구매자" : "Buyer",
    CompanyName: language === "kr" ? "회사명" : "Company Name",
    Email: language === "kr" ? "이메일" : "Email",
    Phone: language === "kr" ? "전화번호" : "Phone",
    BillingAddress: language === "kr" ? "청구지 주소" : "Billing Address",
    ShippingAddress: language === "kr" ? "배송지 주소" : "Shipping Address",
    ShippingMethod: language === "kr" ? "배송방법" : "Shipping Method",
    PaymentMethod: language === "kr" ? "결제방법" : "Payment Method",
  };

  const actionLabelMap = {
    Update: language === "kr" ? "변경" : "Edit",
    Navigate: language === "kr" ? "변경" : "Edit",
  };

  const popMap = {
    Close: language === "kr" ? "닫기" : "Close",
    EnterPhoneNumber:
      language === "kr" ? "전화번호를 입력해주세요" : "Enter Phone Number",
    Save: language === "kr" ? "저장" : "Save",
    Cancel: language === "kr" ? "취소" : "Cancel",
    PhoneNumber: language === "kr" ? "전화번호" : "Phone Number",
    CreateAddress: language === "kr" ? "주소등록" : "Create Address",
    EditAddress: language === "kr" ? "주소변경" : "Edit Address",
  };

  const handleSave = (address) => {
    const label = `${address.address_line}, ${address.postal_code}, ${address.country_name}`;

    if (onUpdateBillingAddress) {
      onUpdateBillingAddress({
        ...address,
        label,
        id: editTarget === undefined ? null : editTarget.id,
      });
    }

    onClose();
    setEditTarget(null);
  };

  useEffect(() => {
    if (data.Phone) {
      setPhoneNumber(data.Phone);
    }
  }, [data.Phone]);

  return (
    <Box mt={8} borderWidth="1px" borderRadius="md" p={6}>
      {Object.entries(data).map(([label, value]) => {
        const displayValue =
          value && typeof value === "object" ? value.label : value;
        const action = actionMap[label] || "Move"; // 기본은 Move
        const translatedLabel = labelMap[label] || label;

        return (
          <>
            <Flex
              key={label}
              justify="space-between"
              align="center"
              py={2}
              borderBottom="1px solid #edf2f7"
            >
              <Text fontWeight="semibold" color="gray.700" minW="150px">
                {translatedLabel}
              </Text>

              <Flex align="center" gap={4} flex="1" justify="space-between">
                <Text color="gray.800" textAlign="left" wordBreak="break-word">
                  {displayValue}
                </Text>

                {/* 조건별 버튼 렌더링 */}
                {action === "Update" && (
                  <Button
                    variant="link"
                    colorScheme="blue"
                    size="sm"
                    onClick={() => {
                      if (label === "Phone") {
                        setPhoneModalOpen(true);
                      } else {
                        // 기본 주소 수정 모달
                        setEditTarget(value);
                        onOpen();
                      }
                    }}
                  >
                    {actionLabelMap.Update}
                  </Button>
                )}

                {action === "Navigate" && (
                  <Button
                    variant="link"
                    colorScheme="blue"
                    size="sm"
                    onClick={() => {
                      const matchedStep = steps.find(
                        (step) =>
                          step.label.replace(/\s/g, "") ===
                          label.replace(/\s/g, "")
                      );
                      if (matchedStep) router.push(matchedStep.path);
                    }}
                  >
                    {actionLabelMap.Navigate}
                  </Button>
                )}
              </Flex>
            </Flex>
          </>
        );
      })}

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {editTarget ? popMap["EditAddress"] : popMap["CreateAddress"]}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <AddressInput
              title=""
              initialData={editTarget}
              onSave={handleSave}
              language={language}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onClick={onClose}>
              {popMap["Close"]}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
      <Modal isOpen={isPhoneModalOpen} onClose={() => setPhoneModalOpen(false)}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>{popMap["PhoneNumber"]}</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Input
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder={popMap["EnterPhoneNumber"]}
            />
          </ModalBody>
          <ModalFooter>
            <Button
              colorScheme="blue"
              mr={3}
              onClick={() => {
                if (onUpdatePhone) {
                  onUpdatePhone(phoneNumber);
                }
                setPhoneModalOpen(false);
              }}
            >
              {popMap["Save"]}
            </Button>

            <Button variant="ghost" onClick={() => setPhoneModalOpen(false)}>
              {popMap["Close"]}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
