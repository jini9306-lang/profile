import React from 'react'
import worksData from '../data/worksData'
import '../css/works.css'

const Works = () => {
  return (
    <section className="works">

      <div className="inner">

        <div className="works_intro">
          <h3 className="ko">제가 만든 것들입니다.</h3>
        </div>

        <div className="works_list">

          {worksData.map((work, index) => (
            <article className={`work work_${index + 1}`} key={work.title}>

              <div className="work_image">
                <img src={work.image} alt={work.title} />
              </div>

              <div className="work_info">
                <p className="work_category ko">
                  {work.category}
                </p>

                <h2 className="work_title en">
                  {work.title}
                </h2>

                <p className="work_tagline ko">
                  {work.tagline}
                </p>

                {work.description && (
                  <p className="work_description ko">
                    {work.description}
                  </p>
                )}

                {work.retrospective && (
                  <p className="work_retrospective ko">
                    {work.retrospective}
                  </p>
                )}

                <p className="work_stack en">
                  {work.stack}
                </p>

                <div className="work_links">
                  {work.link && (
                    <a href={work.link} target="_blank" rel="noopener noreferrer" className="work_link en">
                      SITE
                    </a>
                  )}
                  {work.pptLink && (
                    <a href={work.pptLink} target="_blank" rel="noopener noreferrer" className="work_link en">
                      PPT
                    </a>
                  )}
                </div>
              </div>

            </article>
          ))}

        </div>

      </div>

    </section>
  )
}

export default Works
