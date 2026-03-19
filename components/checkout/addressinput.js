import {
  Box,
  Text,
  Input,
  Checkbox,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useTheme,
} from "@chakra-ui/react";
import React, { useState, useMemo, useEffect } from "react";
import ReactSelect from "react-select";
import countryList from "react-select-country-list";
import { getTranslation, detectLanguage } from "../common/translations";

import { useRouter } from "next/router";

export default function AddressForm({
  title,
  onSave,
  initialData = null,
  language,
}) {
  const router = useRouter();
  const lang = language === "kr" ? "ko" : "en";
  const theme = useTheme(); // Chakra theme 참조
  const [formData, setFormData] = useState({
    addressLine: "",
    postalCode: "",
    countryValue: null,
    isSetDefault: false,
  });

  const [errors, setErrors] = useState({});

  const countryOptions = useMemo(() => countryList().getData(), []);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.addressLine)
      newErrors.addressLine = getTranslation("en", "enterAddress");
    if (!formData.postalCode)
      newErrors.postalCode = getTranslation("en", "enterZip");
    if (!formData.countryValue)
      newErrors.countryValue = getTranslation("en", "enterCountry");
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;

    const address = {
      address_line: formData.addressLine,
      postal_code: formData.postalCode,
      country_code: formData.countryValue.value,
      country_name: formData.countryValue.label,
      set_default: formData.isSetDefault,
    };
    const isNew = !initialData; // ✅ 여기서 생성 여부 판단
    if (onSave) onSave(address, isNew);
  };

  // React-Select custom styles
  const selectStyles = {
    control: (base, state) => ({
      ...base,
      borderColor: errors.countryValue
        ? theme.colors.red[500]
        : state.isFocused
        ? theme.colors.blue[500]
        : base.borderColor,
      boxShadow: state.isFocused
        ? `0 0 0 1px ${theme.colors.blue[500]}`
        : "none",
      "&:hover": {
        borderColor: state.isFocused
          ? theme.colors.blue[500]
          : base.borderColor,
      },
    }),
  };
  useEffect(() => {
    if (initialData && initialData.address_line) {
      const matchedCountry = countryOptions.find(
        (opt) => opt.value === initialData.country_code
      );

      setFormData({
        addressLine: initialData.address_line || "",
        postalCode: initialData.postal_code || "",
        countryValue: matchedCountry || null,
        isSetDefault: !!initialData.set_default,
      });
    }
  }, [initialData, countryOptions]);

  return (
    <Box mt={8} p={6} borderWidth="1px" borderRadius="md">
      <Text fontSize="lg" fontWeight="bold" mb={4}>
        {title}
      </Text>

      {/* Address Line */}
      <FormControl isInvalid={errors.addressLine} mb={4}>
        <FormLabel>{getTranslation(lang, "addressLine")}*</FormLabel>

        <Input
          value={formData.addressLine}
          onChange={(e) => handleChange("addressLine", e.target.value)}
        />
        <FormErrorMessage>{errors.addressLine}</FormErrorMessage>
      </FormControl>

      {/* Country */}
      <FormControl isInvalid={errors.countryValue} mb={4}>
        <FormLabel>{getTranslation(lang, "country")}*</FormLabel>

        <ReactSelect
          options={countryOptions}
          value={formData.countryValue}
          onChange={(val) => handleChange("countryValue", val)}
          styles={selectStyles}
        />
        {errors.countryValue && (
          <Box color="red.500" fontSize="sm" mt={1}>
            {errors.countryValue}
          </Box>
        )}
      </FormControl>

      {/* Postal Code */}
      <FormControl isInvalid={errors.postalCode} mb={4}>
        <FormLabel>{getTranslation(lang, "zipCode")}*</FormLabel>

        <Input
          value={formData.postalCode}
          onChange={(e) => handleChange("postalCode", e.target.value)}
          width="200px"
        />
        <FormErrorMessage>{errors.postalCode}</FormErrorMessage>
      </FormControl>

      {/* Default Checkbox */}
      <Checkbox
        borderColor="gray.400"
        colorScheme="blue"
        isChecked={formData.isSetDefault}
        onChange={(e) => handleChange("isSetDefault", e.target.checked)}
        mb={6}
      >
        {getTranslation(lang, "setDefault")}
      </Checkbox>

      {/* Save Button */}
      <Box textAlign="left">
        <Button colorScheme="blue" width="200px" onClick={handleSubmit}>
          {getTranslation(lang, "save")}
        </Button>
      </Box>
    </Box>
  );
}
