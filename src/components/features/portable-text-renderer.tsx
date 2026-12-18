import type { PortableTextComponents } from "next-sanity";
import { ArrowUpRight } from "lucide-react";

export const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <div className="mt-16 mb-8 pt-8 border-t border-zinc-800/80 first:mt-0 first:pt-0 first:border-0">
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-3 font-heading">
          <span className="w-2.5 h-7 rounded-full bg-cyan-500 shrink-0 shadow-sm shadow-cyan-500/50" />
          <span className="bg-gradient-to-r from-zinc-100 via-zinc-200 to-zinc-400 bg-clip-text text-transparent">
            {children}
          </span>
        </h2>
      </div>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-zinc-100 mt-12 mb-6 flex items-center gap-2.5 font-heading">
        <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0 shadow-sm shadow-cyan-400/50" />
        <span>{children}</span>
      </h3>
    ),
    normal: ({ children }) => {
      // Avoid rendering empty paragraph elements with huge margins if content is blank
      if (!children || (Array.isArray(children) && children.length === 1 && children[0] === "")) {
        return null;
      }
      return (
        <p className="text-zinc-300 leading-relaxed md:leading-8 text-base md:text-lg my-8 first:mt-0 last:mb-0">
          {children}
        </p>
      );
    },
    blockquote: ({ children }) => (
      <blockquote className="my-10 rounded-2xl bg-zinc-900/60 border border-zinc-800/80 border-l-4 border-l-cyan-500 p-6 md:p-7 backdrop-blur-md shadow-lg shadow-cyan-950/20 text-zinc-200 text-base md:text-lg italic not-prose">
        <div className="flex items-start gap-4">
          <div className="text-cyan-400 font-serif text-4xl leading-none select-none shrink-0">&ldquo;</div>
          <div className="flex-1 not-italic text-zinc-200 leading-relaxed md:leading-8">{children}</div>
        </div>
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-5 my-10 list-none p-0 not-prose">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="space-y-4 my-10 list-none p-0 not-prose">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="relative group flex items-start gap-3.5 p-4 rounded-xl bg-zinc-900/40 hover:bg-zinc-900/80 border border-zinc-800/80 hover:border-cyan-500/40 transition-all duration-300 shadow-sm hover:shadow-cyan-500/5 hover:-translate-y-0.5">
        <span className="mt-1.5 w-2 h-2 rounded-full bg-cyan-400 shrink-0 group-hover:scale-125 group-hover:shadow-[0_0_8px_rgba(6,182,212,0.8)] transition-all duration-300" />
        <div className="text-sm md:text-base text-zinc-300 leading-relaxed flex-1">
          {children}
        </div>
      </li>
    ),
    number: ({ children, index }) => (
      <li className="flex items-start gap-3.5 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/80 text-sm md:text-base text-zinc-300 leading-relaxed">
        <span className="w-6 h-6 rounded-full bg-zinc-800 border border-zinc-700 text-cyan-400 text-xs font-bold flex items-center justify-center shrink-0">
          {(index ?? 0) + 1}
        </span>
        <div className="flex-1 text-zinc-300 leading-relaxed">
          {children}
        </div>
      </li>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-zinc-100 text-white tracking-wide">
        {children}
      </strong>
    ),
    code: ({ children }) => (
      <code className="px-2 py-0.5 rounded-md font-mono text-xs md:text-sm bg-zinc-900 border border-zinc-800 text-cyan-300 font-normal">
        {children}
      </code>
    ),
    link: ({ children, value }) => {
      const href = value?.href;
      if (!href) {
        return <span>{children}</span>;
      }
      const isExternal = !href.startsWith("/");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer noopener" : undefined}
          className="inline-flex items-center text-cyan-400 hover:text-cyan-300 underline underline-offset-4 decoration-cyan-500/40 hover:decoration-cyan-400 transition-colors font-medium"
        >
          {children}
          {isExternal && <ArrowUpRight className="w-3.5 h-3.5 ml-0.5 inline opacity-70" />}
        </a>
      );
    },
  },
};
