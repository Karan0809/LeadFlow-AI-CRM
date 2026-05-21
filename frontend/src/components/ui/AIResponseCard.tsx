"use client";

import toast
from "react-hot-toast";

import {
  Copy,
} from "lucide-react";

interface Props {
  title: string;
  content: string;
}

export default function AIResponseCard({
  title,
  content,
}: Props) {

  const copyToClipboard = () => {

    navigator.clipboard.writeText(
      content
    );

    toast.success(
      "Copied to clipboard"
    );
  };

  return (

    <div className="bg-base-100 rounded-3xl p-8 shadow-sm">

      <div className="flex items-center justify-between mb-6">

        <h2 className="text-2xl font-bold">
          {title}
        </h2>

        <button
          onClick={copyToClipboard}
          className="btn btn-sm rounded-xl"
        >

          <Copy size={18} />

        </button>

      </div>

      <div className="bg-slate-50 rounded-2xl p-6 whitespace-pre-wrap leading-8 text-slate-700">

        {content}

      </div>

    </div>
  );
}