"use client";

import {
  useForm,
} from "react-hook-form";

import toast
from "react-hot-toast";

import {
  useCreateReminderMutation,
} from "@/features/reminders/remindersApi";

export default function ReminderForm() {

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [
    createReminder,
    { isLoading },
  ] = useCreateReminderMutation();

  const onSubmit = async (
    data: any
  ) => {

    const toastId =
      toast.loading("Creating reminder...");

    try {

      await createReminder(data).unwrap();

      toast.dismiss(toastId);

      toast.success(
        "Reminder created successfully"
      );

      reset();

      (
        document.getElementById(
          "add_reminder_modal"
        ) as HTMLDialogElement
      )?.close();

    } catch (error: any) {

      toast.dismiss(toastId);

      toast.error(
        error?.data?.message ||
        "Failed to create reminder"
      );

    }
  };

  return (

    <dialog
      id="add_reminder_modal"
      className="modal"
    >

      <div className="modal-box max-w-2xl rounded-3xl">

        <h2 className="text-3xl font-bold mb-8">
          Create Reminder
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <input
            {...register("title")}
            placeholder="Reminder Title"
            className="input input-bordered w-full"
          />

          <input
            {...register("lead")}
            placeholder="Lead Name"
            className="input input-bordered w-full"
          />

          <textarea
            {...register("description")}
            placeholder="Description"
            className="textarea textarea-bordered w-full"
          />

          <input
            type="datetime-local"
            {...register("dueDate")}
            className="input input-bordered w-full"
          />

          <select
            {...register("priority")}
            className="select select-bordered w-full"
          >

            <option>Low</option>

            <option>Medium</option>

            <option>High</option>

            <option>Urgent</option>

          </select>

          <button
            className="btn btn-primary w-full"
          >

            {
              isLoading
                ? "Creating..."
                : "Create Reminder"
            }

          </button>

        </form>

      </div>

    </dialog>
  );
}