import {
  Box,
  Input,
  Flex,
  Checkbox,
  InputGroup,
  InputRightElement,
  IconButton,
  FormControl,
  FormErrorMessage,
} from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import BaseLayout from "../../../components//base_layout_global";
import { SetToken, GetCookie } from "../../../provider/common";
import { authLogin, decodeTokenParameter } from "../../../provider/auth";
import Link from "next/link";
import ReactSelect from "react-select";
import AddressInput from "../../../components/checkout/addressinput";
import AddressList from "../../../components/address";

import {
  getTranslation,
  detectLanguage,
} from "../../../components/common/translations";
import { useRouter } from "next/router";
import { add } from "date-fns";
import { fetchServerSideSwitchData } from "../../../lib/getServerSideSwitchData";

const axios = require("axios").default;

export default function Home({ serverSideSwitchData }) {
  const router = useRouter();
  const lang = detectLanguage(router);
  const [switchData, setSwitchData] = useState(serverSideSwitchData);
  const [shippingAddressList, setShippingAddressList] = useState([]);
  const [shippingDefaultKey, setShippingDefaultKey] = useState(null);
  const [isSameAsBilling, setIsSameAsBilling] = useState(false);
  const [shippingInitialData, setShippingInitialData] = useState(null);
  const [saveShippingAddress, setSaveShippingAddress] = useState(null);
  const [summaryData, setSummaryData] = useState({});
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [total, setTotal] = useState("");

  const updateSummaryField = (field, value) => {
    setSummaryData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleShippingAddressSelect = (selectedAddress) => {
    const fullAddress = `${selectedAddress.label}`;
    updateSummaryField("ShippingAddress", fullAddress);
    setShippingDefaultKey(selectedAddress.id);
    setSaveShippingAddress(selectedAddress);
  };

  const SHIPPING_API_URL = `${process.env.ONDA_API_URL}/api/checkout/shipping-address`;

  const handleShippingAddressEdit = async (savedAddress, isNew) => {
    if (isNew) {
      await handleShippingCreateAddress(savedAddress);
    } else {
      await handleShippingUpdateAddress(savedAddress);
    }
  };
  const handleShippingAddressDelete = async (deleteAddress) => {
    if (total === 1) {
      alert(getTranslation(lang, "onlyOneShippingAddress"));
      return;
    }

    const body = {
      id: deleteAddress.id,
      address_line: deleteAddress.address_line,
      postal_code: deleteAddress.postal_code,
      country_code: deleteAddress.country_code,
      country_name: deleteAddress.country_name,
      set_default: deleteAddress.set_default,
    };

    await axios.delete(SHIPPING_API_URL, {
      data: body,
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    // 다시 그리기
    fetchShippingAddressSummary();
  };

  const handleShippingCreateAddress = async (savedAddress) => {
    try {
      const result = await axios.post(SHIPPING_API_URL, savedAddress, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });
      const address = result.data.data;
      const fullAddress =
        address.address_line +
        "," +
        address.postal_code +
        "," +
        address.country_name;

      const newItem = {
        id: address.id.toString(),
        address_line: address.address_line,
        postal_code: address.postal_code,
        country_code: address.country_code,
        country_name: address.country_name,
        set_default: address.set_default === 1,
        label: fullAddress,
      };

      setShippingAddressList((prevList) => [...prevList, newItem]);
      setShippingDefaultKey(newItem.id);
      setSaveShippingAddress(newItem);
      updateSummaryField("ShippingAddress", fullAddress);
      // 다시 그리기
      fetchShippingAddressSummary();
    } catch (error) {
      console.error("Failed to create address:", error);
    }
  };

  const handleShippingUpdateAddress = async (savedAddress) => {
    const body = {
      id: savedAddress.id,
      address_line: savedAddress.address_line,
      postal_code: savedAddress.postal_code,
      country_code: savedAddress.country_code,
      country_name: savedAddress.country_name,
      set_default: savedAddress.set_default,
    };

    await axios.patch(SHIPPING_API_URL, body, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
      },
    });

    if (shippingDefaultKey === savedAddress.id) {
      updateSummaryField("ShippingAddress", savedAddress);
      setSaveShippingAddress(savedAddress);
    }
    // 다시 그리기
    fetchShippingAddressSummary();
  };

  const handleShippingCreateFirst = async (savedAddress) => {
    await handleShippingCreateAddress(savedAddress);
  };

  const fetchShippingAddressSummary = async (isInitial = false) => {
    try {
      const url = `${process.env.ONDA_API_URL}/api/checkout/shipping-address-mypage?page=${page}&offset=${perPage}`;
      const response = await axios.get(url, {
        headers: {
          "content-type": "application/json",
          Authorization: `Bearer ${await GetCookie("ondaPcToken")}`,
        },
      });

      const shipping = response.data.shippingAdressLists?.find(
        (addr) => addr.id === response.data.shippingAddressKey
      );
      setShippingAddressList(response.data.shippingAdressLists || []);
      setPerPage(10);
      setTotal(response.data.shippingAdressListCnt);

      if (isInitial) {
        setShippingDefaultKey(response.data.shippingAddressKey || null);
        setSaveShippingAddress(shipping);
      }
      return shipping;
    } catch (error) {
      console.error("Failed to fetch summary:", error);
    }
  };

  const handlePageChange = (page) => setPage(page);

  useEffect(() => {
    fetchShippingAddressSummary();
  }, [page, perPage]);

  // console.log(total);

  return (
    <BaseLayout>
      <div className="modify_wrap mypage_container">
        <div className="mypage_reponse">
          <div>
            <div>
              <div className="modify_switch">
                <div>
                  <div className="modify_switch_lft">
                    <div>
                      <i className="xi-user-o"></i>
                    </div>
                    <p>
                      <strong>{switchData.name}</strong>
                      <span>
                        <i className="xi-maker"></i>
                        {switchData.country_name}
                      </span>
                    </p>
                  </div>
                  <div className="modify_switch_rt">
                    {switchData.role === "seller" ? (
                      <p>
                        <strong>Supplier</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : switchData.role === "buyer" ? (
                      <p className="modify_switch_buyer">
                        <strong>Buyer</strong>
                        <i className="xi-building"></i>
                      </p>
                    ) : (
                      ""
                    )}
                  </div>
                </div>

                <div>
                  <p>Company Verification Status :</p>
                  {switchData.role === "seller" ? (
                    <span>Verified</span>
                  ) : switchData.role === "buyer" ? (
                    <span>Unverified</span>
                  ) : (
                    ""
                  )}
                </div>
              </div>
              <div className="mypage_title">
                <ul>
                  <li>
                    <Link href="/en/mypage/modify">
                      {getTranslation(lang, "MypageInformation")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/en/mypage/company">
                      {getTranslation(lang, "MypageCompanyInformation")}
                    </Link>
                  </li>
                  <li className="on">
                    <Link href="/en/mypage/address">
                      {getTranslation(lang, "addressBook")}
                    </Link>
                  </li>
                  <li>
                    <Link href="/en/mypage/message">
                      {getTranslation(lang, "Notifications")}
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="modify_table" id="address_table">
                {shippingAddressList.length > 0 ? (
                  <AddressList
                    addressList={shippingAddressList}
                    onSave={(address, isNew) => {
                      handleShippingAddressEdit(address, isNew); // 백엔드 처리용
                    }}
                    defaultAddress={shippingDefaultKey}
                    onChange={handleShippingAddressSelect}
                    handlePageChange={handlePageChange}
                    page={page}
                    total={total}
                    perPage={perPage}
                    onDelete={(address) => {
                      handleShippingAddressDelete(address); // 백엔드 처리용
                    }}
                  />
                ) : (
                  <AddressInput
                    key={isSameAsBilling ? "billing" : "manual"}
                    title="Select a Shipping Address Option"
                    initialData={shippingInitialData}
                    onSave={handleShippingCreateFirst}
                  />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
export async function getServerSideProps(context) {
  const token = context.req.cookies.ondaPcToken;
  const serverSideSwitchData = await fetchServerSideSwitchData(token);
  return {
    props: {
      serverSideSwitchData,
    },
  };
}
