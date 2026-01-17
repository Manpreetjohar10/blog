import { useState } from "react";
import { BlogList } from "@/components/BlogList";
import { BlogDetail } from "@/components/BlogDetail";
import { CreateBlogForm } from "@/components/CreateBlogForm";
export default function Home() {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  return (
   <div className="min-h-screen bg-gray-50">
  {/* Header */}
  <header className="border-b bg-white">
    <div className="max-w-6xl mx-auto px-4 py-4">
      <h1 className="text-xl font-semibold tracking-tight">
        CA Monk Blog Platform
      </h1>
      <p className="text-sm text-gray-500">
        Insights on finance, tax, and professional growth
      </p>
    </div>
  </header>

  {/* Main */}
  <main className="py-8">
    <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
      {/* LEFT */}
      <div className="space-y-6">
        <CreateBlogForm />
        <BlogList onSelect={setSelectedId} />
      </div>

      {/* RIGHT */}
      <div className="md:col-span-2 bg-white rounded-xl shadow-sm border p-6">
        <BlogDetail blogId={selectedId} />
      </div>
    </div>
  </main>
</div>

  );
}
