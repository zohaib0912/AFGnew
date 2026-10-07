import type { BlogPostBodyBlock } from "@/data/blog";

type PostBodyProps = {
  blocks: BlogPostBodyBlock[];
};

export function PostBody({ blocks }: PostBodyProps) {
  return (
    <div className="blog-content">
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "h2") {
          return (
            <h2
              key={key}
              className="mt-12 text-2xl font-bold tracking-tight text-primary sm:text-3xl"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "h3") {
          return (
            <h3 key={key} className="mt-10 text-xl font-bold text-primary sm:text-2xl">
              {block.text}
            </h3>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={key}
              className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-muted sm:text-lg"
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        return (
          <p key={key} className="mt-5 text-base leading-8 text-muted sm:text-lg">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
