"use client";

import {
  useLogoutMutation,
} from "@/features/auth/authApi";

import { useDispatch }
from "react-redux";

import { setUser }
from "@/redux/slices/authSlice";

import { useRouter }
from "next/navigation";

export default function LogoutButton() {

  const [logout] =
    useLogoutMutation();

  const dispatch =
    useDispatch();

  const router =
    useRouter();

  const handleLogout = async () => {

    await logout({});

    dispatch(setUser(null));

    router.push("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="btn btn-error"
    >
      Logout
    </button>
  );
}