import { apiSlice } from "@/redux/api/apiSlice";

export const leadsApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getLeads: builder.query({
      query: () => ({
        url: "/leads",
      }),

      providesTags: ["Lead"],
    }),

    createLead: builder.mutation({
      query: (data) => ({
        url: "/leads",

        method: "POST",

        body: data,
      }),

      invalidatesTags: ["Lead"],
    }),

    getLeadById: builder.query({
      query: (id) => ({
        url: `/leads/${id}`,
      }),

      providesTags: ["Lead"],
    }),
  }),
});

export const { useGetLeadsQuery, useCreateLeadMutation, useGetLeadByIdQuery } =
  leadsApi;
