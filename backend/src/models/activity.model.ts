import mongoose, { Schema, Document } from "mongoose";

export interface IActivity extends Document {
  leadId: mongoose.Types.ObjectId;
  type: string;
  description: string;
  createdBy: mongoose.Types.ObjectId;
}

const activitySchema = new Schema<IActivity>(
  {
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
    },

    type: {
      type: String,
      enum: [
        "Call",
        "Meeting",
        "Email",
        "Follow-up",
        "Status Update",
        "Note",
      ],
      required: true,
    },

    description: {
      type: String,
      required: true,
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

const Activity = mongoose.model<IActivity>(
  "Activity",
  activitySchema
);

export default Activity;