
import Image from 'next/image';
import Link from 'next/link';
import { FiCalendar, FiClock, FiUser, FiArrowRight } from 'react-icons/fi';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  image: string;
  slug: string;
}

// Sample data – replace with real data fetching in production
const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Understanding Modern CSS: Container Queries & Cascade Layers',
    excerpt: 'Explore the latest CSS features that are changing how we build responsive layouts and maintainable style systems in 2025.',
    date: 'Jan 15, 2025',
    readTime: '8 min read',
    author: 'Alex Rivera',
    category: 'CSS',
    image: '/images/blogi1.jpg',
    slug: 'modern-css-2025',
  },
  {
    id: '2',
    title: 'TypeScript 5.5: What’s New and Why It Matters',
    excerpt: 'A deep dive into the latest TypeScript features including improved type inference, better error messages and more strict checks.',
    date: 'Jan 10, 2025',
    readTime: '12 min read',
    author: 'Sofia Chen',
    category: 'TypeScript',
    image: '/images/blogi2.jpg',
    slug: 'typescript-5-5-features',
  },
  {
    id: '3',
    title: 'React Server Components vs Client Components in 2025',
    excerpt: 'When to use each, performance implications, and real-world patterns that top teams are using right now.',
    date: 'Dec 28, 2024',
    readTime: '10 min read',
    author: 'Marcus Kim',
    category: 'React',
    image: '/images/blogi3.jpg',
    slug: 'rsc-vs-client-2025',
  },
];

export default function Blog() {
  return (
    <main id='blog' className="min-h-screen bg-gradient-to-b from-slate-950 via-indigo-950 to-slate-950 text-slate-200">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 px-5 sm:px-8 lg:px-12">
        <div className="absolute inset-0 bg-grid-slate-800/30 [mask-image:linear-gradient(0deg,transparent,#000_40%)]" />
        
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
            WebTech Blog
          </h1>
          <p className="mt-6 text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
            Deep dives, tutorials, and the latest in frontend, backend, DevOps, and modern web development.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="pb-24 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="group relative bg-slate-900/60 backdrop-blur-sm border border-slate-800/60 rounded-2xl overflow-hidden hover:border-indigo-500/50 transition-all duration-300 hover:shadow-2xl hover:shadow-indigo-950/20"
              >
                {/* Image */}
                <div className="relative aspect-[16/9] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                  
                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium bg-indigo-600/80 backdrop-blur-sm text-white rounded-full border border-indigo-500/30">
                      {post.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col">
                  <div className="flex items-center gap-4 text-sm text-slate-400 mb-4">
                    <div className="flex items-center gap-1.5">
                      <FiCalendar size={16} />
                      <time dateTime={post.date}>{post.date}</time>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FiClock size={16} />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-semibold text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-2 mb-3">
                    {post.title}
                  </h2>

                  <p className="text-slate-400 line-clamp-3 mb-6 flex-grow">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <FiUser size={16} className="text-indigo-400" />
                      <span>{post.author}</span>
                    </div>

                    <Link
                      href={`/blog/${post.slug}`}
                      className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-medium group/link"
                    >
                      Read article
                      <FiArrowRight 
                        size={16} 
                        className="group-hover/link:translate-x-1 transition-transform" 
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load more / Pagination */}
          <div className="mt-16 text-center">
            <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-medium rounded-xl transition-colors shadow-lg shadow-indigo-950/30">
              Load more articles
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}