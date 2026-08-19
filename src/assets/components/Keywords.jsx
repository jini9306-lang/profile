import React from 'react'
import '../css/keywords.css'

const keywordData = [
  {
    title: '궁금합니다.',
    description: '궁금한 건 직접 찾아봅니다.',
    keyword: 'CURIOUS',
    color: 'yellow',
  },
  {
    title: '찾아봅니다.',
    description: '안 되면 이유부터 찾습니다.',
    keyword: 'PROBLEM SOLVER',
    color: 'purple',
  },
  {
    title: '관찰합니다.',
    description: '작은 차이를 살펴봅니다.',
    keyword: 'DETAIL-ORIENTED',
    color: 'orange',
  },
  {
    title: '바꿔봅니다.',
    description: '새로운 방법을 두려워하지 않습니다.',
    keyword: 'ADAPTIVE',
    color: 'blue',
  },
  {
    title: '배웁니다.',
    description: '배우면서 더 나아집니다.',
    keyword: 'ALWAYS LEARNING',
    color: 'green',
  },
  // {
  //   title: '함께합니다.',
  //   description: '함께 더 좋은 방법을 찾습니다.',
  //   keyword: 'COLLABORATIVE',
  //   color: 'purple',
  // },
]

const Keywords = () => {
  return (
    <section className="keywords">
      <div className="inner">

        <div className="keywords_intro">
          <h3 className="ko">저는 이런 사람입니다.</h3>
        </div>

        <div className="keywords_list">
          {keywordData.map((item, index) => (
            <div
              className={`keyword keyword_${index + 1} ${item.color}`}
              key={item.title}
            >
              <h1 className="keyword_title ko">
                {item.title}
              </h1>

              <div className="keyword_hover">
                <h3 className="keyword_desc ko">
                  {item.description}
                </h3>

                <h3 className="keyword_en en">
                  {item.keyword}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Keywords
