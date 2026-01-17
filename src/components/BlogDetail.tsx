import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../api/blogs";

export function BlogDetail({ blogId }: { blogId: number | null }) {
 const { data, isLoading } = useQuery({
  queryKey: ["blog", blogId],
  queryFn: () => getBlogById(blogId as number),
  enabled: blogId !== null,
});


if (!blogId) {
  return (
    <div className="text-center text-gray-400 text-sm py-20">
      Select a blog to read its content
    </div>
  );
}

  if (isLoading) return <p>Loading blog...</p>;

 return (
  <div className="space-y-5">
  <img
    src={data!.coverImage}
    alt={data!.title}
    className="w-full h-72 object-cover rounded-lg"
  />

  <div className="text-xs uppercase tracking-wide text-gray-400">
    {data!.category.join(" · ")}
  </div>

  <h1 className="text-2xl font-semibold text-gray-900">
    {data!.title}
  </h1>

  <p className="text-gray-700 leading-relaxed text-sm">
    {data!.content}
  </p>
</div>

);

}
