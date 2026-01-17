import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createBlog } from "@/api/blogs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function CreateBlogForm() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createBlog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    mutation.mutate({
      title: form.title.value,
      description: form.description.value,
      content: form.content.value,
      category: ["TECH"],
      coverImage: "https://picsum.photos/800/400",
      date: new Date().toISOString(),
    });

    form.reset();
  };

  return (
  <div className="bg-white rounded-xl shadow-sm border p-5">
  <h2 className="text-base font-semibold mb-4">
    Create New Blog
  </h2>

  <form onSubmit={handleSubmit} className="space-y-3">
    <input
      name="title"
      placeholder="Title"
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black focus:outline-none"
      required
    />

    <input
      name="description"
      placeholder="Short description"
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-black focus:outline-none"
      required
    />

    <textarea
      name="content"
      placeholder="Full content"
      className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm h-28 resize-none focus:ring-2 focus:ring-black focus:outline-none"
      required
    />

    <button
      type="submit"
      className="w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition"
    >
      Publish Blog
    </button>
  </form>
</div>
);
}
