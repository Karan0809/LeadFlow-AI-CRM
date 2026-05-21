"use client";

import {
  useForm,
} from "react-hook-form";

import toast
from "react-hot-toast";

import {
  useCreateLeadMutation,
} from "@/features/leads/leadsApi";

export default function LeadForm() {

  const {
    register,
    handleSubmit,
    reset,
  } = useForm();

  const [
    createLead,
    { isLoading },
  ] = useCreateLeadMutation();

  const onSubmit = async (
    data: any
  ) => {

    const toastId =
      toast.loading("Creating lead...");

    try {

      await createLead(data).unwrap();

      toast.dismiss(toastId);

      toast.success(
        "Lead created successfully"
      );

      reset();

      (
        document.getElementById(
          "add_lead_modal"
        ) as HTMLDialogElement
      )?.close();

    } catch (error: any) {

      toast.dismiss(toastId);

      toast.error(
        error?.data?.message ||
        "Failed to create lead"
      );

    }
  };

  return (

    <dialog
      id="add_lead_modal"
      className="modal"
    >

      <div className="modal-box max-w-3xl rounded-3xl">

        <h2 className="text-3xl font-bold mb-8">
          Add New Lead
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-2 gap-5"
        >

          <input
            {...register("name")}
            placeholder="Lead Name"
            className="input input-bordered w-full"
          />

          <input
            {...register("email")}
            placeholder="Email"
            className="input input-bordered w-full"
          />

          <input
            {...register("phone")}
            placeholder="Phone"
            className="input input-bordered w-full"
          />

          <input
            {...register("company")}
            placeholder="Company"
            className="input input-bordered w-full"
          />

          <select
            {...register("status")}
            className="select select-bordered"
          >

            <option>New</option>

            <option>Interested</option>

            <option>Converted</option>

          </select>

          <select
            {...register("priority")}
            className="select select-bordered"
          >

            <option>Low</option>

            <option>Medium</option>

            <option>High</option>

            <option>Urgent</option>

          </select>

          <textarea
            {...register("notes")}
            placeholder="Notes"
            className="textarea textarea-bordered col-span-2"
          />

          <button
            className="btn btn-primary col-span-2"
          >

            {
              isLoading
                ? "Creating..."
                : "Create Lead"
            }

          </button>

        </form>

      </div>

    </dialog>
  );
}