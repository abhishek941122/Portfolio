import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import leetcode from '../assets/leetcode.png';

const PROFILES_DATA = [
  {
    platform: "LeetCode",
    handle: "@abhishek941122",
    description: "DSA & algorithmic problem solving",
    link: "https://leetcode.com/u/abhishek941122/",
    image: leetcode,
    accent: "bg-neo-yellow",
  },
  {
    platform: "GitHub",
    handle: "@abhishek941122",
    description: "Full-stack & GenAI repositories",
    link: "https://github.com/abhishek941122",
    icon: FaGithub,
    accent: "bg-neo-accent",
  },
];

const CodingProfiles = () => {
  return (
    <section id="profiles" className="py-20 bg-neo-bg border-y-3 border-black">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-5xl md:text-7xl font-display font-black mb-12 text-center uppercase text-black">
          Coding Profiles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {PROFILES_DATA.map((profile, index) => {
            const IconComponent = profile.icon;
            return (
              <motion.a
                key={profile.platform}
                href={profile.link}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="neo-card bg-white hover:-translate-y-1 hover:shadow-neo-lg transition-all flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 border-3 border-black ${profile.accent} flex items-center justify-center overflow-hidden flex-shrink-0 p-2`}>
                    {profile.image ? (
                      <img
                        src={profile.image}
                        alt={profile.platform}
                        className="w-full h-full object-contain"
                      />
                    ) : (
                      <IconComponent size={28} className="text-black" />
                    )}
                  </div>

                  <div className="text-left">
                    <h3 className="text-2xl font-bold text-black">{profile.platform}</h3>
                    <p className="text-sm font-mono font-bold text-gray-700">{profile.handle}</p>
                    <p className="text-sm font-medium text-gray-600">{profile.description}</p>
                  </div>
                </div>

                <span className="p-2 border-2 border-black bg-neo-yellow group-hover:bg-neo-main group-hover:text-white transition-colors flex-shrink-0">
                  <ArrowUpRight size={20} />
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
