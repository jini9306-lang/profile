import React from 'react'
import '../css/techstack.css'

const stackData = {
  frontend: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'jQuery',
  ],
  frameworks: [
    'React(vite)',
  ],
  collaboration: [
    'Git',
    'GitHub',
    'Notion',
  ],
  design: [
    'Figma',
    'Photoshop',
    'After Effects',
    'Premiere Pro',
  ],
};

const groupLabels = {
  frontend: 'FRONTEND',
  frameworks: 'FRAMEWORKS',
  collaboration: 'COLLABORATION',
  design: 'DESIGN',
};

const TechStack = () => {
  return (
    <section className="tech_stack">

      <div className="inner">

        <div className="tech_intro">
          <h3 className="ko">사용할 수 있는 기술입니다.</h3>
        </div>

        {Object.entries(stackData).map(([key, items]) => (
          <div className="tech_group" key={key}>

            <h2 className="en">{groupLabels[key]}</h2>

            <div className="tech_list">
              {items.map((item) => (
                <span className="tech_item en" key={item}>
                  {item}
                </span>
              ))}
            </div>

          </div>
        ))}

      </div>

    </section>
  )
}

export default TechStack