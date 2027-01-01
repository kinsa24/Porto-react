import { skills } from "../data/skills";
import { SkillCard } from "./SkillCard";
import "./skills.css";
import { useLanguage } from "../context/LanguageContext";

export const Skills = () => {
  const { t } = useLanguage();

  const allSkills = [
    ...skills.filter((e) => e.language),
    ...skills.filter((e) => e.framework),
    ...skills.filter((e) => e.tools),
    ...skills.filter((e) => e.devops),
    ...skills.filter((e) => e.prompt),
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="skills-heading">
        <h2 className="section-heading">
          {t.skills.heading} <span>{t.skills.middle}</span> {t.skills.end}
        </h2>
        <p>{t.skills.subtitle}</p>
      </div>

      <SkillCard skills={allSkills} marquee={true} />
    </section>
  );
};
