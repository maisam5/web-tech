import type { FC } from 'react';

interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string;
  gradient: string;
}

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Branding & Strategy",
    description: "We build strong, memorable brand identities backed by clear strategic direction.",
    icon: "✦",
    gradient: "from-rose-500 via-purple-500 to-indigo-500",
  },
  {
    id: 2,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that users love to use every day.",
    icon: "✧",
    gradient: "from-cyan-500 via-teal-500 to-emerald-500",
  },
  {
    id: 3,
    title: "Web Development",
    description: "Fast, modern, scalable websites & applications built with the latest tech.",
    icon: "⚡",
    gradient: "from-amber-500 via-orange-500 to-red-500",
  },
  {
    id: 4,
    title: "Motion & Animation",
    description: "Bringing digital products to life with smooth animations and micro-interactions.",
    icon: "🌊",
    gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
  },
];

const Services: FC = () => {
  return (
    <section id="services" className="relative min-h-screen w-full py-16 md:py-20 lg:py-28 bg-gradient-to-b from-slate-950 via-purple-950/80 to-slate-950">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-600/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-pink-600/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 container mx-auto px-5 sm:px-6 lg:px-8 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-cyan-300 bg-clip-text text-transparent">
              Our Services
            </span>
          </h2>
          <p className="mt-5 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto">
            We transform ideas into exceptional digital experiences
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className={`
                group relative
                bg-slate-900/60 backdrop-blur-md
                border border-slate-800/60 hover:border-slate-600/80
                rounded-2xl md:rounded-3xl
                p-7 md:p-9
                transition-all duration-500
                hover:scale-[1.03] hover:-translate-y-1.5
                hover:shadow-xl hover:shadow-purple-900/20
              `}
            >
              {/* Gradient overlay on hover */}
              <div
                className={`
                  absolute inset-0 rounded-2xl md:rounded-3xl
                  bg-gradient-to-br ${service.gradient}
                  opacity-0 group-hover:opacity-20
                  transition-opacity duration-700
                `}
              />

              <div className="relative z-10">
                {/* Icon */}
                <div className="text-5xl md:text-6xl mb-6 opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                  {service.icon}
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4 group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-200 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-slate-300 text-base leading-relaxed font-light">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mt-16 md:mt-20 text-center">
          <button
            type="button"
            className={`
              inline-flex items-center gap-3 px-8 py-4
              bg-gradient-to-r from-purple-600 to-pink-600
              hover:from-purple-500 hover:to-pink-500
              text-white font-medium rounded-full
              transition-all duration-300
              hover:shadow-lg hover:shadow-purple-700/40
              hover:scale-105 active:scale-95
            `}
          >
            Let's Start a Project
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;
