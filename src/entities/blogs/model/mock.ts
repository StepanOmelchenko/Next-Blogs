import { BlogPost, BlogPostInfo } from '@/entities/blogs/model/type';

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'getting-started-with-nextjs-15',
    title: 'Getting Started with Next.js 15',
    excerpt:
      'Learn how to build modern web applications with the latest features of Next.js 15 including Server Components, caching, and performance optimizations.',
    date: 'April 5, 2026',
    category: 'Tutorial',
    readTime: '8 min read',
    content: `
      <h2>Introduction to Next.js 15</h2>
      <p>Next.js 15 introduces several groundbreaking features that revolutionize how we build web applications. The most significant change is the enhanced support for React Server Components, which allows developers to render components on the server, reducing client-side JavaScript and improving performance.</p>

      <h3>Key Features</h3>
      <ul>
        <li><strong>Server Components by Default</strong>: All components are now server components unless explicitly marked as client components.</li>
        <li><strong>Improved Caching</strong>: Enhanced caching strategies with fine-grained control over cache behavior.</li>
        <li><strong>Performance Optimizations</strong>: Automatic code splitting, image optimization, and font optimization.</li>
        <li><strong>Developer Experience</strong>: Faster builds, improved error messages, and better TypeScript support.</li>
      </ul>

      <h3>Getting Started</h3>
      <p>To create a new Next.js 15 project, run the following command:</p>

      <pre><code>npx create-next-app@latest my-app</code></pre>

      <p>During the setup, you'll be prompted to configure various options including TypeScript, Tailwind CSS, ESLint, and more. We recommend enabling all these features for the best developer experience.</p>

      <h3>Building Your First Page</h3>
      <p>Create a new page in the <code>app</code> directory. Next.js 15 uses the App Router by default, which provides a file-based routing system. Each file in the <code>app</code> directory corresponds to a route in your application.</p>

      <p>With these new features, Next.js 15 makes it easier than ever to build fast, scalable web applications with excellent developer experience.</p>
    `,
    author: {
      name: 'Alex Johnson',
      role: 'Senior Frontend Developer',
      avatar: 'AJ',
    },
    tags: ['Next.js', 'React', 'Tutorial', 'Web Development'],
  },
  {
    id: 2,
    slug: 'mastering-typescript-for-react-developers',
    title: 'Mastering TypeScript for React Developers',
    excerpt:
      'Advanced TypeScript patterns and techniques specifically tailored for React developers to write more robust and maintainable code.',
    date: 'March 28, 2026',
    category: 'Development',
    readTime: '12 min read',
    content: `
      <h2>TypeScript and React: A Perfect Match</h2>
      <p>TypeScript brings static typing to JavaScript, and when combined with React, it creates a powerful development environment that catches errors early and provides excellent IDE support.</p>

      <h3>Advanced Type Patterns</h3>
      <p>Learn how to use advanced TypeScript features like conditional types, mapped types, and template literal types to create type-safe React components and hooks.</p>

      <h3>Best Practices</h3>
      <ul>
        <li>Properly typing component props with interfaces or types</li>
        <li>Creating generic components for maximum reusability</li>
        <li>Type-safe event handlers and form submissions</li>
        <li>Using TypeScript with popular React libraries</li>
      </ul>
    `,
    author: {
      name: 'Maria Chen',
      role: 'TypeScript Expert',
      avatar: 'MC',
    },
    tags: ['TypeScript', 'React', 'Development', 'Best Practices'],
  },
  {
    id: 3,
    slug: 'future-of-web-development-2026',
    title: 'The Future of Web Development in 2026',
    excerpt:
      'Exploring emerging trends and technologies that are shaping the future of web development, from AI integration to new framework paradigms.',
    date: 'March 15, 2026',
    category: 'Trends',
    readTime: '10 min read',
    content: `
      <h2>What's Next for Web Development?</h2>
      <p>The web development landscape is evolving rapidly. In 2026, we're seeing several key trends that are reshaping how we build for the web.</p>

      <h3>AI-Powered Development</h3>
      <p>AI tools are becoming integral to the development workflow, from code generation and optimization to automated testing and debugging.</p>

      <h3>Edge Computing</h3>
      <p>With the rise of edge computing, more processing is happening closer to users, reducing latency and improving performance for global applications.</p>

      <h3>WebAssembly</h3>
      <p>WebAssembly continues to gain traction, enabling high-performance applications that run in the browser at near-native speeds.</p>
    `,
    author: {
      name: 'David Kim',
      role: 'Tech Futurist',
      avatar: 'DK',
    },
    tags: ['Trends', 'AI', 'WebAssembly', 'Future'],
  },
  {
    id: 4,
    slug: 'building-accessible-web-applications',
    title: 'Building Accessible Web Applications',
    excerpt:
      'A comprehensive guide to implementing accessibility best practices in modern web applications to ensure inclusivity for all users.',
    date: 'March 3, 2026',
    category: 'Accessibility',
    readTime: '15 min read',
    content: `
      <h2>Why Accessibility Matters</h2>
      <p>Accessibility isn't just a legal requirement—it's a moral imperative and good business practice. Building accessible web applications ensures that everyone, regardless of ability, can use your products.</p>

      <h3>Key Principles</h3>
      <p>Follow the Web Content Accessibility Guidelines (WCAG) to create inclusive experiences. Focus on perceivability, operability, understandability, and robustness.</p>

      <h3>Practical Implementation</h3>
      <ul>
        <li>Semantic HTML elements</li>
        <li>Proper ARIA attributes</li>
        <li>Keyboard navigation support</li>
        <li>Color contrast considerations</li>
        <li>Screen reader compatibility</li>
      </ul>
    `,
    author: {
      name: 'Sarah Williams',
      role: 'Accessibility Advocate',
      avatar: 'SW',
    },
    tags: ['Accessibility', 'WCAG', 'Inclusive Design', 'Best Practices'],
  },
  {
    id: 5,
    slug: 'performance-optimization-techniques',
    title: 'Performance Optimization Techniques',
    excerpt:
      'Practical strategies for improving web application performance, from code splitting and lazy loading to image optimization and caching.',
    date: 'February 20, 2026',
    category: 'Performance',
    readTime: '11 min read',
    content: `
      <h2>Optimizing for Speed</h2>
      <p>Performance is critical for user experience, SEO, and conversion rates. Modern web applications require careful optimization to deliver fast, responsive experiences.</p>

      <h3>Core Web Vitals</h3>
      <p>Understand and optimize for Google's Core Web Vitals: Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS).</p>

      <h3>Optimization Strategies</h3>
      <ul>
        <li>Code splitting and lazy loading</li>
        <li>Image optimization with next/image</li>
        <li>Effective caching strategies</li>
        <li>Minimizing JavaScript bundle size</li>
        <li>Server-side rendering and static generation</li>
      </ul>
    `,
    author: {
      name: 'Michael Rodriguez',
      role: 'Performance Engineer',
      avatar: 'MR',
    },
    tags: ['Performance', 'Optimization', 'Core Web Vitals', 'Speed'],
  },
  {
    id: 6,
    slug: 'state-management-2026-beyond-redux',
    title: 'State Management in 2026: Beyond Redux',
    excerpt:
      'Exploring modern state management solutions for React applications, comparing Zustand, Jotai, and React Query for different use cases.',
    date: 'February 10, 2026',
    category: 'State Management',
    readTime: '9 min read',
    content: `
      <h2>The Evolution of State Management</h2>
      <p>While Redux has been the go-to solution for state management in React applications for years, new libraries have emerged that offer simpler APIs and better developer experience.</p>

      <h3>Modern Alternatives</h3>
      <p>Explore the strengths and weaknesses of popular modern state management solutions:</p>

      <ul>
        <li><strong>Zustand</strong>: Minimalistic, hook-based state management</li>
        <li><strong>Jotai</strong>: Atomic state management inspired by Recoil</li>
        <li><strong>React Query</strong>: Server state management with caching</li>
        <li><strong>Valtio</strong>: Proxy-based state management</li>
      </ul>

      <h3>Choosing the Right Tool</h3>
      <p>The best state management solution depends on your specific use case, team preferences, and application complexity. Consider factors like learning curve, bundle size, and community support.</p>
    `,
    author: {
      name: 'Taylor Smith',
      role: 'React Consultant',
      avatar: 'TS',
    },
    tags: ['State Management', 'React', 'Zustand', 'Jotai', 'React Query'],
  },
];

export const blogPostsInfo: BlogPostInfo[] = [
  {
    id: 1,
    slug: 'getting-started-with-nextjs-15',
    title: 'Getting Started with Next.js 15',
    excerpt:
      'Learn how to build modern web applications with the latest features of Next.js 15 including Server Components, caching, and performance optimizations.',
    date: 'April 5, 2026',
    category: 'Tutorial',
    readTime: '8 min read',
  },
  {
    id: 2,
    slug: 'mastering-typescript-for-react-developers',
    title: 'Mastering TypeScript for React Developers',
    excerpt:
      'Advanced TypeScript patterns and techniques specifically tailored for React developers to write more robust and maintainable code.',
    date: 'March 28, 2026',
    category: 'Development',
    readTime: '12 min read',
  },
  {
    id: 3,
    slug: 'future-of-web-development-2026',
    title: 'The Future of Web Development in 2026',
    excerpt:
      'Exploring emerging trends and technologies that are shaping the future of web development, from AI integration to new framework paradigms.',
    date: 'March 15, 2026',
    category: 'Trends',
    readTime: '10 min read',
  },
  {
    id: 4,
    slug: 'building-accessible-web-applications',
    title: 'Building Accessible Web Applications',
    excerpt:
      'A comprehensive guide to implementing accessibility best practices in modern web applications to ensure inclusivity for all users.',
    date: 'March 3, 2026',
    category: 'Accessibility',
    readTime: '15 min read',
  },
  {
    id: 5,
    slug: 'performance-optimization-techniques',
    title: 'Performance Optimization Techniques',
    excerpt:
      'Practical strategies for improving web application performance, from code splitting and lazy loading to image optimization and caching.',
    date: 'February 20, 2026',
    category: 'Performance',
    readTime: '11 min read',
  },
  {
    id: 6,
    slug: 'state-management-2026-beyond-redux',
    title: 'State Management in 2026: Beyond Redux',
    excerpt:
      'Exploring modern state management solutions for React applications, comparing Zustand, Jotai, and React Query for different use cases.',
    date: 'February 10, 2026',
    category: 'State Management',
    readTime: '9 min read',
  },
];
