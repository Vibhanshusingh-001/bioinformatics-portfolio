import { skills } from "../skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">

        <p className="text-emerald-400 font-mono">
          03 / TECHNOLOGY
        </p>

        <h2 className="text-4xl font-bold my-8">
          Technical Skills
        </h2>

        <div className="grid md:grid-cols-2
          lg:grid-cols-3 gap-5">

          {skills.map((group) => (
            <div key={group.category}
              className="border border-white/10
              rounded-xl p-6">

              <h3 className="text-lg font-bold
                text-emerald-400 mb-5">
                {group.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill}
                    className="bg-white/5 text-gray-300
                    rounded px-3 py-2 text-xs">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}