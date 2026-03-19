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
import AddressInput from "../components/checkout/addressinput";
import Pagination from "react-js-pagination";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import {
  getTranslation,
  detectLanguage,
} from "../components/common/translations";
import { useRouter } from "next/router";

export default function AddressLists({
  addressList = [],
  onSave,
  defaultAddress,
  handlePageChange,
  page,
  total,
  perPage,
  onDelete,
}) {
  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [editTarget, setEditTarget] = useState(null); // ✨ 수정 대상
  const router = useRouter();
  const lang = detectLanguage(router);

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

  const handleEditClick = (address) => {
    setEditTarget(address);
    onOpen();
  };

  const handleDelete = (address) => {
    if (onDelete) {
      onDelete(address);
    }
  };

  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md" bg="white">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {getTranslation(lang, "selectShippingAddressOption")}
      </Text>
      <Box height="60px">
        <Button
          colorScheme="blue"
          clear="both"
          float="right"
          mt={4}
          onClick={() => {
            setEditTarget(null); // 신규 등록
            onOpen();
          }}
        >
          {getTranslation(lang, "createNewAddress")}
        </Button>
      </Box>

      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            {editTarget
              ? getTranslation(lang, "editAddress")
              : getTranslation(lang, "newAddress")}
          </ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            {/* ✅ 여기에 로그 찍기 */}
            <AddressInput
              title={
                editTarget
                  ? getTranslation(lang, "editAddress")
                  : getTranslation(lang, "newAddress")
              }
              initialData={editTarget} // ✨ 수정 대상 넘김
              onSave={handleAddressSave}
              language={lang === "ko" ? "kr" : "en"}
            />
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" onClick={onClose}>
              {getTranslation(lang, "Close")}
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Box spacing={4} className="mypage_address_list">
        {addressList.map((address, i) => (
          <Box
            className="address_box"
            key={address.id}
            borderColor={
              selectedAddressId === address.id ? "blue.400" : "gray.200"
            }
            borderRadius="md"
            p={4}
          >
            <Box className="tp">
              {address.set_default == true ? (
                <FontAwesomeIcon icon={faStar} />
              ) : (
                <p></p>
              )}
              <Button
                bg="#3182ce"
                color="#fff"
                size="sm"
                onClick={() => handleDelete(address)}
              >
                {getTranslation(lang, "inventoryDelete")}
              </Button>
              <Button
                bg="#3182ce"
                color="#fff"
                size="sm"
                mr="5px"
                onClick={() => handleEditClick(address)}
              >
                {getTranslation(lang, "edit")}
              </Button>
            </Box>

            <Box className="md">{address.address_line}</Box>
            <Box className="btm">
              <span>{address.country_name}</span>
              <strong>{address.postal_code}</strong>
            </Box>
          </Box>
        ))}
      </Box>

      <Button visibility="hidden"></Button>

      <Box className="address_pagination">
        <Pagination
          activePage={page}
          itemsCountPerPage={perPage}
          totalItemsCount={total}
          pageRangeDisplayed={5}
          prevPageText={"‹"}
          nextPageText={"›"}
          onChange={handlePageChange}
        />
      </Box>
    </Box>
  );
}
