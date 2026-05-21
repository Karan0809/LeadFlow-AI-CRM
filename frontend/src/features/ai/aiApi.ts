import { apiSlice }
from "@/redux/api/apiSlice";

export const aiApi =
  apiSlice.injectEndpoints({

    endpoints: (builder) => ({

      generateEmail: builder.mutation({

        query: (data) => ({
          url: "/ai/generate-email",

          method: "POST",

          body: data,
        }),
      }),

      generateSummary: builder.mutation({

        query: (data) => ({
          url: "/ai/generate-summary",

          method: "POST",

          body: data,
        }),
      }),

      generateSuggestions: builder.mutation({

        query: (data) => ({
          url: "/ai/sales-suggestions",

          method: "POST",

          body: data,
        }),
      }),

    }),
});

export const {
  useGenerateEmailMutation,
  useGenerateSummaryMutation,
  useGenerateSuggestionsMutation,
} = aiApi;