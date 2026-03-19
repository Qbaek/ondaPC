import axios from "axios";

export async function fetchServerSideSwitchData(token) {
  const API_URL = `${process.env.ONDA_API_URL}/api/partner/submitEmployeeApplication`;

  const res = await axios.get(API_URL, {
    headers: {
      "content-type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  return res.data.company;
}
