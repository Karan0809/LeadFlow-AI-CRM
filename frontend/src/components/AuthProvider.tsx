"use client";

import { useEffect } from "react";

import { useDispatch } from "react-redux";

import {
  useGetCurrentUserQuery,
} from "@/features/auth/authApi";

import { setUser }
from "@/redux/slices/authSlice";

export default function AuthProvider({
  children,
}: {
  children: React.ReactNode;
}) {

  const dispatch = useDispatch();

  const {
    data,
    isSuccess,
  } = useGetCurrentUserQuery({});

  useEffect(() => {

    if (isSuccess && data?.user) {

      dispatch(setUser(data.user));

    }

  }, [data, isSuccess, dispatch]);

  return <>{children}</>;
}