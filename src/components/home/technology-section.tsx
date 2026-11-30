import { Boxes, Eye, Globe, Languages, Smartphone, Users, Waypoints } from "lucide-react";

const items = [
  {
    icon: Globe,
    title: "HTML5 browser technology",
    copy: "Games run in the browser. Operators embed a demonstration without installing a native client.",
  },
  {
    icon: Boxes,
    title: "Premium 3D graphics",
    copy: "React Three Fiber scenes, GLB characters, lighting, and particles live beside the catalog.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first performance",
    copy: "Layouts, controls, and the 3D budget are designed for phones first, then scaled up.",
  },
  {
    icon: Languages,
    title: "Multi-language architecture",
    copy: "Copy, instructions, and partner records are structured so locales can be added without forking a game.",
  },
  {
    icon: Waypoints,
    title: "Modular game development",
    copy: "Every title keeps its own logic, art, and version inside one codebase and one shared shell.",
  },
  {
    icon: Users,
    title: "Partner management",
    copy: "Organizations, members, approved titles, and licenses stay isolated per customer.",
  },
  {
    icon: Eye,
    title: "Transparent demonstration mechanics",
    copy: "Demos say how a round is resolved on the device. They are labeled simulations, with virtual credits only.",
  },
];

export function TechnologySection() {
  return (
    <section id="technology" className="border-t border-white/10">
      <div className="mx-auto max-w-[1280px] px-5 py-24 lg:px-8">
        <p className="eyebrow">Technology</p>
        <h2 className="font-display mt-3 max-w-[16ch] text-4xl leading-[0.95] md:text-6xl">
          Built for operators. Crafted for players.
        </h2>
        <div className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.title} className="rounded-[24px] bg-white/[0.03] p-6 ring-1 ring-white/10">
              <item.icon className="h-5 w-5 text-[#4cc9ff]" aria-hidden />
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-white/60">{item.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
