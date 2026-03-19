import axios from "axios";

export async function fetchInitialProgress(token, currentStep) {
  const PROCESS_API_URL = `${process.env.ONDA_API_URL}/api/checkout/process`;

  const res = await axios.get(PROCESS_API_URL, {
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    params: {
      currentStep,
    },
  });

  return res.data.data;
}
export async function fetchInitialCartData(token) {
  const CART_API_URL = `${process.env.ONDA_API_URL}/api/checkout/cart`;

  try {
    const res = await axios.get(CART_API_URL, {
      headers: {
        "content-type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return {
      cartTotalAmount: res.data.cartTotalAmount,
      cartTotalCount: res.data.cartTotalCount,
      shippingAmount: res.data.shippingAmount,
      currency: res.data.currency,
      orderNumber: res.data.orderNumber,
      cartLists: res.data.cartLists,
      taxAmount: res.data.taxAmount,
    };
  } catch (error) {
    console.error("fetchInitialCartData error:", error);
    return {
      cartTotalAmount: 0,
      cartTotalCount: 0,
      shippingAmount: 0,
      currency: "KRW",
      orderNumber: 0,
      cartLists: [],
      taxAmount: 0,
    };
  }
}
