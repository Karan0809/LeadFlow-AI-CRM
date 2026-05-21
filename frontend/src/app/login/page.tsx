"use client";

import { useForm } from "react-hook-form";

import { useLoginMutation } from "@/features/auth/authApi";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUser } from "@/redux/slices/authSlice";
import toast from "react-hot-toast";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useDispatch();

  const { register, handleSubmit } = useForm();

  const [login, { isLoading }] = useLoginMutation();

  const onSubmit = async (data: any) => {
    const toastId = toast.loading("Logging in...");

    try {
      const res = await login(data).unwrap();

      dispatch(setUser(res.user));

      toast.dismiss(toastId);

      toast.success("Login successful");

      router.push("/dashboard");
    } catch (error: any) {
      toast.dismiss(toastId);

      toast.error(error?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-base-100 p-10 rounded-3xl shadow-xl w-[450px]"
      >
        <h1 className="text-4xl font-bold mb-8">Login</h1>

        <div className="space-y-5">
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            className="input input-bordered w-full h-14"
          />

          <input
            {...register("password")}
            type="password"
            placeholder="Password"
            className="input input-bordered w-full h-14"
          />

          <button className="btn btn-primary w-full h-14">
            {isLoading ? "Loading..." : "Login"}
          </button>
        </div>
      </form>
    </div>
  );
}
