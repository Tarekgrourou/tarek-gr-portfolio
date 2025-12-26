// src/app/work/[slug]/page.tsx
import { use } from 'react';
import TechSpecGrid from "@/components/TechSpecGrid";

// This is a placeholder data structure. In a real application, you would fetch this
// based on the slug parameter.
const projectData = {
  title: "Project Alpha",
  year: "2024",
  description: [
    "This is a sample description for Project Alpha. The goal was to create a brutalist-elegant interface that feels like a technical manual in an art gallery.",
    "The design emphasizes raw functionality and clear structure, using a minimal color palette and strong typographic hierarchy. All layout containers feature a 1px solid black border to define space and maintain the blueprint-like aesthetic.",
    "The project was built using Next.js and Tailwind CSS, focusing on performance and a clean, maintainable codebase.",
  ],
  heroImage: {
    src: "/placeholder-image.svg", // Using a simple SVG as a placeholder
    alt: "Placeholder image for the project hero section",
  },
};

// SVG placeholder for the hero image
const HeroImagePlaceholder = () => (
    <svg
        width="100%"
        height="400"
        viewBox="0 0 1200 400"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="bg-concrete"
    >
        <rect width="1200" height="400" fill="currentColor" />
        <line x1="0" y1="0" x2="1200" y2="400" stroke="black" strokeWidth="1" />
        <line x1="1200" y1="0" x2="0" y2="400" stroke="black" strokeWidth="1" />
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fill="black" fontSize="24" fontFamily="monospace">
            [ HERO IMAGE ]
        </text>
    </svg>
);


export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  // The `params` object is a Promise. We use `React.use` to unwrap it.
  const { slug } = use(params);

  return (
    <main className="p-4 md:p-6">
      <header className="flex justify-between items-baseline border-b border-black pb-2 mb-4">
        <h1 className="font-heading text-2xl md:text-3xl uppercase font-bold tracking-tighter">
          {projectData.title}: {slug}
        </h1>
        <span className="font-mono text-lg">{projectData.year}</span>
      </header>

      <section className="mb-6 border border-black">
        <HeroImagePlaceholder />
      </section>

      <section className="flex flex-col md:flex-row gap-6">
        <div className="md:w-[30%]">
          <article className="font-body text-lg leading-loose space-y-4">
            {projectData.description.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </article>
        </div>
        <div className="md:w-[70%]">
          <TechSpecGrid />
        </div>
      </section>
    </main>
  );
}
