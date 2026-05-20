import mongoose, { Schema, Document } from "mongoose";

export interface IReminder extends Document {
  leadId: mongoose.Types.ObjectId;
  title: string;
  description?: string;
  dueDate: Date;
  status: string;
  priority: string;
  createdBy: mongoose.Types.ObjectId;
}

const reminderSchema = new Schema<IReminder>(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Completed",
        "Overdue",
      ],
      default: "Pending",
    },

    priority: {
      type: String,
      enum: [
        "Low",
        "Medium",
        "High",
        "Urgent",
      ],
      default: "Medium",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  {
    timestamps: true,
  }
);

const Reminder = mongoose.model<IReminder>(
  "Reminder",
  reminderSchema
);

export default Reminder;