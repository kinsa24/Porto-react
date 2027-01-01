import "./work.css";
import { useLanguage } from "../context/LanguageContext";

export const WorkExperience = () => {
  const { t } = useLanguage();

  return (
    <section id="work" className="work-experience">
      <div className="section-inner">
        <div className="work-header" data-aos="fade-up">
          <h2 className="section-heading">{t.work.heading}</h2>
        </div>

        <div className="work-timeline">
          {t.work.items.map((exp, index) => (
            <div
              key={exp.role + index}
              className="work-item"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <span className="timeline-dot" aria-hidden="true" />
              <span className="work-period">{exp.period}</span>
              <h3 className="work-role">{exp.role}</h3>
              <p className="work-company">{exp.company}</p>
              <p className="work-description">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
