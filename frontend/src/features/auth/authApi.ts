import { apiSlice }
from "@/redux/api/apiSlice";

export const authApi =
  apiSlice.injectEndpoints({

    endpoints: (builder) => ({

      login: builder.mutation({

        query: (data) => ({
          url: "/auth/login",

          method: "POST",

          body: data,
        }),
      }),

      register: builder.mutation({

        query: (data) => ({
          url: "/auth/register",

          method: "POST",

          body: data,
        }),
      }),

      getCurrentUser: builder.query({

        query: () => ({
          url: "/auth/me",
        }),
      }),

      logout: builder.mutation({

        query: () => ({
          url: "/auth/logout",

          method: "POST",
        }),
      }),
    }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetCurrentUserQuery,
  useLogoutMutation,
} = authApi;