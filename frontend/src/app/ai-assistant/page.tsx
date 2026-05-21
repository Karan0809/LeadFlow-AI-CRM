"use client";

import {
  useState,
} from "react";

import DashboardLayout
from "@/components/layout/DashboardLayout";

import AIResponseCard
from "@/components/ui/AIResponseCard";

import {
  useGenerateEmailMutation,
  useGenerateSummaryMutation,
  useGenerateSuggestionsMutation,
} from "@/features/ai/aiApi";

import toast
from "react-hot-toast";

import {
  Sparkles,
  Wand2,
} from "lucide-react";

export default function AIAssistantPage() {

  const [emailResult, setEmailResult] =
    useState("");

  const [summaryResult, setSummaryResult] =
    useState("");

  const [suggestionResult, setSuggestionResult] =
    useState("");

  const [
    generateEmail,
    { isLoading: emailLoading },
  ] = useGenerateEmailMutation();

  const [
    generateSummary,
    { isLoading: summaryLoading },
  ] = useGenerateSummaryMutation();

  const [
    generateSuggestions,
    { isLoading: suggestionLoading },
  ] = useGenerateSuggestionsMutation();

  // EMAIL GENERATOR
  const handleGenerateEmail =
    async () => {

      const toastId =
        toast.loading(
          "Generating AI email..."
        );

      try {

        const res =
          await generateEmail({

            leadName:
              "Rahul Sharma",

            businessType:
              "Software Company",

            discussionNotes:
              "Interested in CRM automation and analytics.",

            tone:
              "Professional",

          }).unwrap();

        setEmailResult(
          res.result
        );

        toast.dismiss(toastId);

        toast.success(
          "Email generated"
        );

      } catch (error) {

        toast.dismiss(toastId);

        toast.error(
          "Failed to generate email"
        );

      }
    };

  // SUMMARY GENERATOR
  const handleGenerateSummary =
    async () => {

      const toastId =
        toast.loading(
          "Generating summary..."
        );

      try {

        const res =
          await generateSummary({

            notes:
              "Client is interested in CRM dashboard with automation and AI features.",

          }).unwrap();

        setSummaryResult(
          res.result
        );

        toast.dismiss(toastId);

        toast.success(
          "Summary generated"
        );

      } catch (error) {

        toast.dismiss(toastId);

        toast.error(
          "Failed to generate summary"
        );

      }
    };

  // SALES SUGGESTIONS
  const handleGenerateSuggestions =
    async () => {

      const toastId =
        toast.loading(
          "Generating sales suggestions..."
        );

      try {

        const res =
          await generateSuggestions({

            leadDetails:
              "Enterprise lead interested in analytics and automation features.",

          }).unwrap();

        setSuggestionResult(
          res.result
        );

        toast.dismiss(toastId);

        toast.success(
          "Suggestions generated"
        );

      } catch (error) {

        toast.dismiss(toastId);

        toast.error(
          "Failed to generate suggestions"
        );

      }
    };

  return (

    <DashboardLayout>

      {/* HEADER */}
      <div className="flex items-center gap-5 mb-10">

        <div className="w-20 h-20 rounded-3xl bg-primary flex items-center justify-center">

          <Sparkles
            size={40}
            className="text-neutral-content"
          />

        </div>

        <div>

          <h1 className="text-5xl font-bold">
            AI Assistant
          </h1>

          <p className="text-base-content/70 mt-2 text-lg">
            Generate smart AI-powered CRM insights
          </p>

        </div>

      </div>

      {/* ACTIONS */}
      <div className="grid grid-cols-3 gap-6 mb-8">

        {/* EMAIL */}
        <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              AI Email
            </h2>

            <Wand2
              size={26}
              className="text-primary"
            />

          </div>

          <p className="text-base-content/70 leading-7">

            Generate professional follow-up emails instantly.

          </p>

          <button
            onClick={handleGenerateEmail}
            className="btn btn-primary w-full mt-8 rounded-2xl"
          >

            {
              emailLoading
                ? "Generating..."
                : "Generate Email"
            }

          </button>

        </div>

        {/* SUMMARY */}
        <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              AI Summary
            </h2>

            <Wand2
              size={26}
              className="text-primary"
            />

          </div>

          <p className="text-base-content/70 leading-7">

            Generate AI summaries for leads and meetings.

          </p>

          <button
            onClick={handleGenerateSummary}
            className="btn btn-primary w-full mt-8 rounded-2xl"
          >

            {
              summaryLoading
                ? "Generating..."
                : "Generate Summary"
            }

          </button>

        </div>

        {/* SUGGESTIONS */}
        <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

          <div className="flex items-center justify-between mb-6">

            <h2 className="text-2xl font-bold">
              AI Suggestions
            </h2>

            <Wand2
              size={26}
              className="text-primary"
            />

          </div>

          <p className="text-base-content/70 leading-7">

            Get AI-powered sales strategies and suggestions.

          </p>

          <button
            onClick={handleGenerateSuggestions}
            className="btn btn-primary w-full mt-8 rounded-2xl"
          >

            {
              suggestionLoading
                ? "Generating..."
                : "Generate Suggestions"
            }

          </button>

        </div>

      </div>

      {/* RESPONSES */}
      <div className="space-y-8">

        {
          emailResult && (

            <AIResponseCard
              title="Generated Email"
              content={emailResult}
            />

          )
        }

        {
          summaryResult && (

            <AIResponseCard
              title="AI Summary"
              content={summaryResult}
            />

          )
        }

        {
          suggestionResult && (

            <AIResponseCard
              title="Sales Suggestions"
              content={suggestionResult}
            />

          )
        }

      </div>

    </DashboardLayout>
  );
}