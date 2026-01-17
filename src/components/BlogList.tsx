import { useQuery } from "@tanstack/react-query";
import { getBlogs } from "@/api/blogs";
import { BlogCard } from "@/components/BlogCard";


export function BlogList({ onSelect }: { onSelect: (id: number) => void }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["blogs"],
    queryFn: getBlogs,
  });

  if (isLoading) return <p>Loading blogs...</p>;
  if (isError) return <p>Failed to load blogs.</p>;

  return (<>
      <div className="space-y-4">
    {data!.map((blog) => (
      <BlogCard
        key={blog.id}
        blog={blog}
        onSelect={onSelect}
      />
    ))}
  </div>
    </>
  );
}
