export default function DocumentationPage() {
  return (
    <main className="min-h-[60vh] px-6 py-16">
      <article className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight">Documentation</h1>
        <div className="mt-6 space-y-4 text-lg leading-relaxed text-gray-700 dark:text-gray-300">
          <p>Create an AGENTS.md file in your repository to give coding agents useful project context.</p>
          <p>Describe the architecture, development commands, verification steps, and local conventions that contributors need.</p>
          <p>Keep instructions focused, current, and close to the code they apply to.</p>
        </div>
      </article>
    </main>
  );
}
