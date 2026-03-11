import React from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { serverURL } from "./serverURL";
import commonAPI from "./commonAPI";

/* ================= AUTH ================= */
const register = async (reqBody) => {
  const res = await commonAPI(
    "POST",
    `${serverURL}/api/register`,
    reqBody,
    { "Content-Type": "application/json" }
  );
  return res.data;
};

const login = async (reqBody) => {
  const res = await commonAPI(
    "POST",
    `${serverURL}/api/login`,
    reqBody,
    { "Content-Type": "application/json" }
  );
  return res.data;
};

const googleLogin = async (reqBody) => {
  const res = await commonAPI(
    "POST",
    `${serverURL}/api/google-login`,
    reqBody,
    { "Content-Type": "application/json" }
  );
  return res.data;
};

/* ================= DONATION ================= */
const createDonation = async (reqBody) => {
  const res = await commonAPI(
    "POST",
    `${serverURL}/api/donations`,
    reqBody,
    { "Content-Type": "application/json" }
  );
  return res.data;
};

/* ================= STRIPE ================= */
const createPaymentIntent = async (amount, token) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await commonAPI(
    "POST",
    `${serverURL}/api/stripe/create-payment-intent`,
    { amount },
    headers
  );

  return res.data; // { clientSecret }
};

/* ================= ADMIN ================= */
const authHeader = (token) => ({
  Authorization: token,
});

const fetchAllDonations = async (token) => {
  const res = await commonAPI(
    "GET",
    `${serverURL}/api/admin/allDonations`,
    {},
    authHeader(token)
  );
  return res.data;
};

const searchUsers = async (query, token) => {
  const res = await commonAPI(
    "GET",
    `${serverURL}/api/admin/search/${encodeURIComponent(query)}`,
    {},
    authHeader(token)
  );
  return res.data;
};

const fetchUserInfo = async (email, token) => {
  const res = await commonAPI(
    "GET",
    `${serverURL}/api/admin/donations?email=${encodeURIComponent(email)}`,
    {},
    authHeader(token)
  );
  return res.data;
};

/* ================= GOOGLE PROVIDER ================= */
const GoogleProvider = ({ children }) => {
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "";
  return React.createElement(GoogleOAuthProvider, { clientId }, children);
};

/* ================= EXPORT ================= */
const api = {
  register,
  login,
  googleLogin,

  // Donation
  createDonation,

  // Stripe
  createPaymentIntent,

  // Admin
  fetchAllDonations,
  searchUsers,
  fetchUserInfo,

  GoogleProvider,
};

export default api;
export { GoogleProvider };
