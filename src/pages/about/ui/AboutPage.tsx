export function AboutPage() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-6">About Us</h1>

        <div className="space-y-6 text-zinc-700 dark:text-zinc-300">
          <p className="text-lg">
            Welcome to our website! We are a team of passionate developers and designers dedicated
            to creating amazing web experiences using modern technologies.
          </p>

          <p>
            Our mission is to build intuitive, performant, and accessible web applications that
            solve real-world problems. We believe in the power of technology to transform businesses
            and improve peoples lives.
          </p>

          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mt-8">Our Values</h2>

          <ul className="list-disc pl-6 space-y-2">
            <li>Quality and attention to detail in every project</li>
            <li>Continuous learning and adoption of best practices</li>
            <li>Collaboration and open communication</li>
            <li>User-centered design and development</li>
            <li>Performance and accessibility as core principles</li>
          </ul>

          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white mt-8">
            Our Technology Stack
          </h2>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-medium text-zinc-900 dark:text-white">Frontend</h3>
              <p className="text-sm mt-2">Next.js, React, TypeScript, Tailwind CSS</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-medium text-zinc-900 dark:text-white">Backend</h3>
              <p className="text-sm mt-2">Node.js, PostgreSQL, REST APIs, GraphQL</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-medium text-zinc-900 dark:text-white">DevOps</h3>
              <p className="text-sm mt-2">Docker, AWS, CI/CD, GitHub Actions</p>
            </div>

            <div className="bg-zinc-100 dark:bg-zinc-800 p-4 rounded-lg">
              <h3 className="font-medium text-zinc-900 dark:text-white">Tools</h3>
              <p className="text-sm mt-2">VS Code, Git, Figma, Jira, Slack</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 w-full">
          <p className="text-zinc-600 dark:text-zinc-400 text-sm">
            Thank you for visiting our website. Feel free to explore our blog for the latest updates
            and insights!
          </p>
        </div>
      </main>
    </div>
  );
}
