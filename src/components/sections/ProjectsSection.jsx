'use client'

import { motion } from 'framer-motion'
import {
  FolderGit2,
  ExternalLink,
  Sparkles,
  Laptop,
  Store,
  Bike,
  Bot,
  Database,
  Cpu
} from 'lucide-react'
import { GithubIcon } from '@/components/icons/SocialIcons'
import { projects } from '@/constants/constants'

export default function ProjectsSection() {
  const subAppIcons = {
    'customer-app': Laptop,
    'restaurant-portal': Store,
    'delivery-partner-app': Bike
  }

  const standaloneIcons = {
    'ai-chatbot-assistant': Bot,
    'rag-knowledge-base': Database
  }

  const ecosystemProjects = projects.filter((p) => p.apps && p.apps.length > 0)
  const standaloneProjects = projects.filter((p) => !p.apps || p.apps.length === 0)

  return (
    <section id='projects' className='pt-20 sm:pt-24 pb-20 border-t border-white/10'>
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.6 }}
        className='text-center mb-10'
      >
        <div className='inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-emerald-400 mb-3'>
          <FolderGit2 className='w-3.5 h-3.5' />
          <span>Featured Work</span>
        </div>
        <h2 className='section-title'>Featured Projects</h2>
      </motion.div>

      {/* Bento Grid Showcase */}
      <div className='max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch'>
        {/* Left Column: Multi-App Ecosystem Card */}
        {ecosystemProjects.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className='lg:col-span-6 glass-card p-6 sm:p-8 border border-white/15 hover:border-emerald-500/40 transition-all duration-300 relative overflow-hidden group shadow-2xl flex flex-col justify-between gap-6'
          >
            {/* Subtle Ambient Radial Glow */}
            <div className='absolute -right-20 -top-20 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/15 transition-all duration-500'></div>

            <div className='relative z-10 flex flex-col gap-5'>
              {/* Badges */}
              <div className='flex flex-wrap items-center gap-2'>
                <div className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold shadow-xs'>
                  <Sparkles className='w-3 h-3 text-emerald-400' />
                  <span>{project.subtitle}</span>
                </div>
                <span className='inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold shadow-xs'>
                  {project.type}
                </span>
              </div>

              {/* Title & Overview */}
              <div>
                <h3 className='text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight mb-2.5'>
                  {project.title}
                </h3>
                <p className='text-sm text-white/75 leading-relaxed font-normal'>
                  {project.overview}
                </p>
              </div>

              {/* Sub-Applications List */}
              <div className='flex flex-col gap-3'>
                {project.apps.map((app) => {
                  const IconComponent = subAppIcons[app.id] || Laptop

                  return (
                    <div
                      key={app.id}
                      className='p-3.5 sm:p-4 rounded-2xl bg-[#091820]/90 backdrop-blur-md border border-emerald-500/30 hover:border-emerald-400/60 hover:bg-[#0c222c] hover:shadow-[0_0_24px_rgba(52,211,153,0.18)] transition-all duration-300 flex items-center justify-between gap-3 group/sub'
                    >
                      <div className='flex items-center gap-3.5 min-w-0'>
                        <div className='w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 text-emerald-400 group-hover/sub:scale-105 group-hover/sub:bg-emerald-500/25 transition-transform duration-200'>
                          <IconComponent className='w-5 h-5' />
                        </div>
                        <div className='min-w-0'>
                          <h4 className='text-sm sm:text-base font-bold text-white group-hover/sub:text-emerald-300 transition-colors truncate'>
                            {app.title}
                          </h4>
                          <p className='text-xs text-white/50 font-medium mt-0.5 truncate'>
                            {app.badge}
                          </p>
                        </div>
                      </div>

                      <div className='flex items-center gap-2 flex-shrink-0'>
                        {app.githubUrl && (
                          <a
                            href={app.githubUrl}
                            target='_blank'
                            rel='noopener noreferrer'
                            title={`View ${app.title} GitHub Source`}
                            aria-label={`View ${app.title} GitHub Source`}
                            className='p-2 rounded-xl bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 hover:border-white transition-all duration-200 shadow-sm'
                          >
                            <GithubIcon className='w-4 h-4' />
                          </a>
                        )}
                        {app.liveUrl && (
                          <a
                            href={app.liveUrl}
                            target='_blank'
                            rel='noopener noreferrer'
                            title={`Launch ${app.title} Live Demo`}
                            aria-label={`Launch ${app.title} Live Demo`}
                            className='p-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-400 text-emerald-300 hover:text-black border border-emerald-500/30 hover:border-emerald-400 transition-all duration-200 shadow-sm'
                          >
                            <ExternalLink className='w-4 h-4' />
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Core Technologies Footer */}
            <div className='relative z-10 pt-4 border-t border-white/10'>
              <div className='flex flex-wrap items-center gap-2'>
                <span className='text-xs font-bold text-white/50 mr-1'>Core Stack:</span>
                {project.technologies.map((tech, idx) => (
                  <span
                    key={idx}
                    className='text-xs font-semibold px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 hover:border-emerald-400/40 transition-colors'
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Right Column: Stacked Standalone Project Cards */}
        <div className='lg:col-span-6 flex flex-col gap-6'>
          {standaloneProjects.map((project, index) => {
            const ProjectIcon = standaloneIcons[project.id] || Cpu

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: 0.1 * (index + 1), ease: [0.16, 1, 0.3, 1] }}
                className='flex-1 glass-card p-6 sm:p-7 border border-white/15 hover:border-emerald-500/40 transition-all duration-300 relative overflow-hidden group shadow-2xl flex flex-col justify-between gap-5'
              >
                {/* Subtle Ambient Radial Glow */}
                <div className='absolute -right-16 -top-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/15 transition-all duration-500'></div>

                <div className='relative z-10'>
                  {/* Top Row: Icon + Badges */}
                  <div className='flex items-center justify-between gap-3 mb-3.5'>
                    <div className='flex flex-wrap items-center gap-2'>
                      <div className='inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold shadow-xs'>
                        <Sparkles className='w-3 h-3 text-emerald-400' />
                        <span>{project.subtitle}</span>
                      </div>
                      <span className='inline-flex items-center px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold shadow-xs'>
                        {project.type}
                      </span>
                    </div>

                    <div className='w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center flex-shrink-0 text-emerald-400 group-hover:scale-105 group-hover:bg-emerald-500/25 transition-transform duration-200'>
                      <ProjectIcon className='w-5 h-5' />
                    </div>
                  </div>

                  {/* Title & Overview */}
                  <h3 className='text-xl sm:text-2xl font-black text-white tracking-tight leading-tight mb-2'>
                    {project.title}
                  </h3>
                  <p className='text-sm text-white/75 leading-relaxed font-normal mb-4'>
                    {project.overview}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className='flex flex-wrap items-center gap-1.5'>
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className='text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-white/90 hover:border-emerald-400/40 transition-colors'
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className='relative z-10 flex items-center gap-3 pt-4 border-t border-white/10'>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white text-white hover:text-black border border-white/10 text-xs font-bold transition-all duration-200 shadow-sm'
                    >
                      <GithubIcon className='w-4 h-4' />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-400 text-emerald-300 hover:text-black border border-emerald-500/30 hover:border-emerald-400 text-xs font-bold transition-all duration-200 shadow-sm'
                    >
                      <ExternalLink className='w-4 h-4' />
                      <span>Live App</span>
                    </a>
                  )}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
