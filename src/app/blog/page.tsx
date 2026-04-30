import Link from "next/link";

const posts = [
  { slug: "html-basico", titulo: "html-basico" },
  { slug: "css-flexbox", titulo: "css-flexbox" },
  { slug: "javascript-dom", titulo: "javascript-DOM" },
];

export default function BlogPage() {
  return (
  <div className="items-center justify-center py-50">
    <section className="bg-white text-black p-8 rounded-xl shadow">
      <h1 className="text-3xl font-bold mb-6">Blog</h1>

      <div className="space-y-4">
        {posts.map((post) => (
          <div
            key={post.slug}
            className="border p-4 rounded-lg flex justify-between items-center"
          >
            <span className="text-lg">{post.titulo}</span>

            <Link
              href={`/blog/${post.slug}`}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Ler post
            </Link>
          </div>
        ))}
      </div>
    </section>
    </div>
  );
}