// components/ProgressModal.js
import React from "react";
import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalBody,
  Progress,
  Box,
} from "@chakra-ui/react";

export default function ProgressModal({
  isOpen,
  onClose,
  progressValue,
  message,
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalOverlay />
      <ModalContent
        position="fixed"
        top="20px"
        right="20px"
        width="300px"
        p={4}
        bg="white"
        borderRadius="md"
        boxShadow="lg"
      >
        <ModalBody>
          <Progress hasStripe isAnimated value={progressValue} mb={4} />
          <Box textAlign="center" fontSize="sm" color="gray.600">
            {message || "처리 중입니다. Please wait..."}
          </Box>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
