export default function ProjectCard({ title, description, tech, github, live, featured = false }) {
  return (
    <div className={`group relative overflow-hidden rounded-lg border transition-all duration-300 ${
      featured 
        ? 'border-blue-500/50 bg-gradient-to-br from-slate-800 to-slate-900 glow-effect' 
        : 'border-slate-700/50 bg-slate-800/30 hover:border-blue-500/30'
    }`}>
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-300" />

      {/* Content */}
      <div className="relative p-6 flex flex-col h-full">
        {/* Featured badge */}
        {featured && (
          <div className="inline-block w-fit mb-3">
            <span className="px-3 py-1 bg-blue-600/20 border border-blue-500/50 rounded-full text-sm text-blue-400">
              Featured Project
            </span>
          </div>
        )}

        {/* Title */}
        <h3 className="text-xl font-bold mb-3 group-hover:text-blue-400 transition-colors">
          {title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm mb-4 flex-grow">
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {tech.map((t, i) => (
            <span
              key={i}
              className="px-2.5 py-1 bg-slate-700/50 text-slate-300 text-xs rounded border border-slate-600/50"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3 pt-4 border-t border-slate-700/50">
          <a
            href={`https://${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-slate-700/50 hover:bg-blue-600 text-center rounded text-sm font-medium transition-colors"
          >
            GitHub
          </a>
          <a
            href={`https://${live}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-center rounded text-sm font-medium transition-colors"
          >
            Live Demo
          </a>
        </div>
      </div>
    </div>
  )
}