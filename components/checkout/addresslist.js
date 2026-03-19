import {
  Box,
  Flex,
  Text,
  Checkbox,
  Button,
  Radio,
  RadioGroup,
  Stack,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import AddressInput from "./addressinput";

export default function AddressList({
  addressList = [],
  onSave,
  defaultAddress,
  onChange,
  language,
}) {
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editTarget, setEditTarget] = useState(null); // ✨ 수정 대상

  // ✅ 라벨 번역 맵
  const labelMap = {
    Select:
      language === "kr"
        ? "배송지를 선택해주세요"
        : "Select a Shipping Address Option",
    Create: language === "kr" ? "등록" : "Create new address",
    Close: language === "kr" ? "닫기" : "Close",
    Edit: language === "kr" ? "수정" : "Edit",
    Delete: language === "kr" ? "삭제" : "Delete",
  };

  useEffect(() => {
    if (
      defaultAddress &&
      addressList.some((addr) => addr.id === defaultAddress)
    ) {
      setSelectedAddressId(defaultAddress);
    }
  }, [defaultAddress, addressList]);

  // 신규 또는 수정 저장 시
  const handleAddressSave = (newAddress) => {
    const isEditMode = !!editTarget;
    const id = isEditMode ? editTarget.id : (addressList.length + 1).toString();
    const fullAddress = `${newAddress.address_line}, ${newAddress.postal_code}, ${newAddress.country_name}`;

    const addressWithId = {
      ...newAddress,
      id,
      label: fullAddress,
    };

    if (onSave) {
      onSave(addressWithId, !isEditMode); // ✅ 두 번째 인자: true = 신규, false = 수정
    }
    if (!isEditMode) {
      setSelectedAddressId(id); // ✅ Create일 때만 선택 변경
    }
    // setSelectedAddressId(id);
    setEditTarget(null);
    onClose();
  };

  const handleRadioChange = (value) => {
    setSelectedAddressId(value);
    const selected = addressList.find((addr) => addr.id === value);
    if (onChange && selected) {
      onChange(selected);
    }
  };

  const handleEditClick = (address) => {
    setEditTarget(address);
    onOpen();
  };

  const handleDeleteClick = (address) => {
    // 삭제 리스트 추가
  };

  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md" bg="white">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {labelMap["Select"]}
      </Text>

      <RadioGroup onChange={handleRadioChange} value={selectedAddressId}>
        <Stack spacing={4}>
          {addressList.map((address) => (
            <Box
              key={address.id}
              border="1px solid"
              borderColor={
                selectedAddressId === address.id ? "blue.400" : "gray.200"
              }
              borderRadius="md"
              p={4}
            >
              <Flex justify="space-between" align="center">
                <Flex align="center">
                  <Radio value={address.id} colorScheme="blue" />
                  <Text fontSize="sm" color="gray.800" ml={2}>
                    {address.label}
                  </Text>
                </Flex>
                <div style={{ display: "flex", gap: "4px" }}>
                  <Button size="sm" onClick={() => handleEditClick(address)}>
                    {labelMap["Edit"]}
                  </Button>
                  {/* <Button size="sm" onClick={() => handleDeleteClick(address)}>
                    {labelMap["Delete"]}
                  </Button> */}
                </div>
              </Flex>
            </Box>
          ))}
        </Stack>
      </RadioGroup>

      <Button
        colorScheme="blue"
        mt={6}
        onClick={() => {
          setEditTarget(null); // 신규 등록
          onOpen();
        }}
      >
        {labelMap["Create"]}
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {language === "kr"
              ? editTarget
                ? "배송지 수정"
                : "배송지 등록"
              : editTarget
              ? "Edit Address"
              : "New Address"}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {/* ✅ 여기에 로그 찍기 */}
            <AddressInput
              title={""}
              initialData={editTarget} // ✨ 수정 대상 넘김
              onSave={handleAddressSave}
              language={language}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onClick={onClose}>
              {labelMap["Close"]}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
