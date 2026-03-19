// provider/NotificationContext.js
import React, { createContext, useContext, useState } from "react";
import { GetCookie } from "./common"; // 이미 provider에 있음

const NotificationContext = createContext();

export const NotificationProvider = ({ children }) => {
  const [notiCount, setNotiCount] = useState(0); // 알림 개수
  const [cartCount, setCartCount] = useState(0); // 장바구니 보관 개수
  const [rfqCount, setRfqCount] = useState(0); // 견적바구니 보관 개수

  const fetchNotiCount = async () => {
    try {
      const token = await GetCookie("ondaPcToken");
      const response = await fetch(
        `${process.env.ONDA_API_URL}/api/noti?page=1&offset=3&notiStatus=unread&type=&country=en`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "content-type": "application/json",
          },
        }
      );
      const data = await response.json();
      setNotiCount(data.data_cnt);
    } catch (err) {
      console.error("Failed to fetch unread count", err);
      setNotiCount(0);
    }
  };

  const fetchCartCount = async () => {
    try {
      const token = await GetCookie("ondaPcToken");
      const response = await fetch(
        `${process.env.ONDA_API_URL}/api/order/shoppingCartCount`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "content-type": "application/json",
          },
        }
      );
      const data = await response.json();
      setCartCount(data.data);
    } catch (err) {
      console.error("Failed to fetch unread count", err);
      setCartCount(0);
    }
  };
  const fetchRfqCount = async () => {
    try {
      const token = await GetCookie("ondaPcToken");
      const response = await fetch(
        `${process.env.ONDA_API_URL}/api/quotebasket/count`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "content-type": "application/json",
          },
        }
      );
      const data = await response.json();
      setRfqCount(data.data);
    } catch (err) {
      console.error("Failed to fetch unread count", err);
      setRfqCount(0);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notiCount,
        cartCount,
        rfqCount,
        fetchNotiCount,
        fetchCartCount,
        fetchRfqCount,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext);
