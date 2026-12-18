export default function AboutPage() {
  return (
    <main className="min-h-[60vh] px-6 py-16">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">About</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          <p>AGENTS.md is an open format for giving coding agents project-specific instructions.</p>
          <p>It gives teams a predictable place to explain how their repositories are organized and how contributors should work in them.</p>
          <p>The format is designed to work across tools, so project guidance can stay close to the code it describes.</p>
        </div>
      </article>
    </main>
  );
}
