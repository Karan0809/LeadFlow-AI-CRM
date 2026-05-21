"use client";

import {
  useSelector,
} from "react-redux";

import { RootState }
from "@/redux/store";

const useAuth = () => {

  const { user } = useSelector(
    (state: RootState) => state.auth
  );

  return {
    user,
    isAuthenticated: !!user,
  };
};

export default useAuth;