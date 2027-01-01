import "./skills.css";
import Marquee from "react-fast-marquee";

export const SkillCard = ({ skills, marquee = false }) => {
  const renderSkills = () =>
    skills.map((skill) => (
      <div className="skill-item" key={skill.id}>
        <span className="skill-logo-tile">
          <img
            src={skill.url}
            alt={skill.name}
            className="skills-logo"
            loading="lazy"
          />
        </span>
        <p className="title-icon">{skill.name}</p>
      </div>
    ));

  return (
    <div className="skills-box">
      {marquee ? (
        <div className="skills-marquee-wrapper">
          <Marquee
            speed={26}
            gradient={false}
            pauseOnHover={true}
            pauseOnClick={false}
            direction="left"
          >
            {renderSkills()}
          </Marquee>
        </div>
      ) : (
        <div className="skills-container">{renderSkills()}</div>
      )}
    </div>
  );
};
