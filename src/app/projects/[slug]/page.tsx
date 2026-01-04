import { PROJECTS } from "@/lib/data";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { AreaChart, Card, Title, Text } from "@tremor/react";

// Generate static params for performance
export async function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) return notFound();

  return (
    <main className="min-h-screen bg-background text-slate-300 py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <Link href="/#projects" className="inline-flex items-center text-primary hover:underline mb-8 gap-2">
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">{project.title}</h1>
          <div className="flex flex-wrap gap-3 mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="px-3 py-1 bg-surface border border-white/10 rounded-full text-sm text-secondary">
                {tag}
              </span>
            ))}
            <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-bold border border-primary/20">
              {project.metric}
            </span>
          </div>
        </div>

        {/* Interactive Chart Section (Conditional) */}
        {project.chartData && (
          <div className="mb-12">
            <Card className="bg-surface border-white/10 ring-0">
              <Title className="text-white">Live Data Visualization</Title>
              <Text>Interactive view of the metrics analyzed in this project.</Text>
              <AreaChart
                className="h-72 mt-4"
                data={project.chartData}
                index="date"
                categories={["Churn Rate"]}
                colors={["cyan"]}
                yAxisWidth={40}
                showAnimation={true}
              />
            </Card>
          </div>
        )}

        {/* Case Study Content */}
        <div className="prose prose-invert prose-lg max-w-none mb-12">
          <h3 className="text-2xl font-bold text-white mb-4">The Challenge</h3>
          <p className="leading-relaxed mb-8">{project.content}</p>
          
          <h3 className="text-2xl font-bold text-white mb-4">The Solution (Code)</h3>
          <p className="mb-4">Here is a snippet of the Python logic used to train the model:</p>
          
          <div className="rounded-xl overflow-hidden border border-white/10 bg-[#1e1e1e]">
             <div className="bg-[#2d2d2d] px-4 py-2 text-xs text-slate-400 border-b border-white/5">
                PYTHON
             </div>
             <SyntaxHighlighter 
                language="python" 
                style={vscDarkPlus} 
                customStyle={{ margin: 0, padding: '1.5rem', background: 'transparent' }}
             >
                {project.codeSnippet || ""}
             </SyntaxHighlighter>
          </div>
        </div>
      </div>
    </main>
  );
}