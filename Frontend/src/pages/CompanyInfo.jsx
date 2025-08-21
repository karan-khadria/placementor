import React, {useEffect, useState, useMemo} from 'react'
import {client, urlFor} from '../sanity/client'
import {useParams, Link} from 'react-router-dom'

const CompanyInfo = () => {
  const allInterviewsQuery =
    '*[_type=="questionaaire" && defined(slug.current)] | order(publishedAt desc){_id, name, company, role, slug, profileImage}'

  const [allInterviews, setAllInterviews] = useState([])
  const [companydet, setCompanydet] = useState(null)
  const {slug} = useParams()

  useEffect(() => {
    setCompanydet(null)
    client
      .fetch(
        `*[_type == "questionaaire" && slug.current == $slug][0]{
          name,
          company,
          role,
          profileImage,
          "questions": question[]->{question},
          "answers": answers[]->{answer}
        }`,
        {slug},
      )
      .then(setCompanydet)
  }, [slug])

  useEffect(() => {
    client.fetch(allInterviewsQuery).then(setAllInterviews)
  }, [allInterviewsQuery])

  const similarInfo = useMemo(() => {
    if (!companydet || !allInterviews.length) return []
    return allInterviews.filter(
      (item) => item.company === companydet.company && item.name !== companydet.name,
    )
  }, [companydet, allInterviews])

  if (!companydet) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-600 text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 py-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-8 group"
        >
          <svg
            className="w-5 h-5 mr-2 transition-transform duration-300 group-hover:-translate-x-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M10 19l-7-7m0 0l7-7m-7 7h18"
            ></path>
          </svg>
          Back to All Experiences
        </Link>

        {/* --- Main Layout: Two Columns on Desktop, Stacked on Mobile --- */}
        <div className="flex flex-col lg:flex-row lg:gap-12">
          {/* --- Left Column: Interview Details --- */}
          <div className="lg:w-3/5 w-full">
            {/* Main Content Card */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden">
              {/* Header Section */}
              <div className="p-8 md:p-10 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row items-center text-center sm:text-left">
                  {companydet.profileImage && (
                    <img
                      src={urlFor(companydet.profileImage).width(120).height(120).url()}
                      alt={companydet.name}
                      className="rounded-full w-24 h-24 sm:w-28 sm:h-28 object-cover flex-shrink-0 mb-6 sm:mb-0 sm:mr-8 border-4 border-gray-100"
                    />
                  )}
                  <div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">
                      {companydet.name}
                    </h1>
                    <p className="text-xl text-blue-600 font-semibold mt-1">{companydet.company}</p>
                    <p className="text-md text-gray-600 mt-1">{companydet.role}</p>
                  </div>
                </div>
              </div>

              {/* Q&A Section */}
              <div className="p-8 md:p-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-8">Interview Q&A</h2>
                <div className="space-y-8">
                  {companydet.questions?.map((q, i) => (
                    <div key={i}>
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">
                        <span className="text-blue-600 font-bold">Q{i + 1}:</span> {q.question}
                      </h3>
                      <div className="text-gray-700 leading-relaxed bg-gray-100 p-4 rounded-lg border border-gray-200">
                        <span className="font-bold text-gray-800">A: </span>
                        {companydet.answers && companydet.answers[i]
                          ? companydet.answers[i].answer
                          : 'No answer provided.'}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* --- Right Column: Similar Experiences --- */}
          <div className="lg:w-2/5 w-full mt-12 lg:mt-0">
            {/* Make the sidebar sticky on large screens */}
            <div className="lg:sticky lg:top-8">
              {similarInfo.length > 0 && (
                <section className="bg-white rounded-xl border border-gray-200 shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                    More from {companydet.company}
                  </h2>
                  <div className="flex flex-col gap-4">
                    {similarInfo.map((item) => (
                      <Link
                        key={item._id}
                        to={`/${item.slug.current}`}
                        className="block rounded-lg p-4 border border-gray-200 hover:bg-gray-50 hover:border-blue-400 transition-all duration-300"
                      >
                        <div className="flex items-center gap-4">
                          {item.profileImage && (
                            <img
                              src={urlFor(item.profileImage).width(60).height(60).url()}
                              alt={item.name}
                              className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                            />
                          )}
                          <div>
                            <h3 className="text-lg font-bold text-gray-900 leading-tight">
                              {item.name}
                            </h3>
                            <p className="text-gray-600 text-sm">{item.role}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyInfo
