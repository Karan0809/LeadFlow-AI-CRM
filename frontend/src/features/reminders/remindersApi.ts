import { apiSlice }
from "@/redux/api/apiSlice";

export const remindersApi =
  apiSlice.injectEndpoints({

    endpoints: (builder) => ({

      getReminders: builder.query({

        query: () => ({
          url: "/reminders",
        }),

        providesTags: ["Reminder"],
      }),

      createReminder: builder.mutation({

        query: (data) => ({
          url: "/reminders",

          method: "POST",

          body: data,
        }),

        invalidatesTags: ["Reminder"],
      }),

    }),
});

export const {
  useGetRemindersQuery,
  useCreateReminderMutation,
} = remindersApi;