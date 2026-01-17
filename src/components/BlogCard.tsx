import { Blog } from "@/api/blogs";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  blog: Blog;
  onSelect: (id: number) => void;
}


export function BlogCard({ blog, onSelect }: Props) {
  return (<>
<Card
  onClick={() => onSelect(blog.id)}
  className="cursor-pointer rounded-xl border border-gray-200 hover:shadow-md transition"
>
  <CardContent className="p-4 space-y-2">
    <div className="text-[11px] uppercase tracking-wider text-gray-400">
      {blog.category.join(" · ")}
    </div>

    <h3 className="text-sm font-semibold text-gray-900">
      {blog.title}
    </h3>

    <p className="text-xs text-gray-600 line-clamp-2">
      {blog.description}
    </p>
  </CardContent>
</Card>

    </>
  );
}
