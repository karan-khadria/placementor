import React, {useEffect, useState} from 'react'
import {client} from '../sanity/client'
import {Link} from 'react-router-dom'
import {urlFor} from '../sanity/client'

const QUERY =
  '*[_type=="questionaaire" && defined(slug.current)] | order(publishedAt desc){publishedAt,_id,name,company,role,slug,companyLogo,profileImage,job}'

const Home = () => {
  const [info, setInfo] = useState([])
  const [search, setSearch] = useState('')

  useEffect(() => {
    client.fetch(QUERY).then(setInfo)
  }, [])

  const filteredInfo = info.filter(
    (item) =>
      item.company.toLowerCase().includes(search.toLowerCase()) ||
      item.role.toLowerCase().includes(search.toLowerCase()) ||
      (item.job && item.job.toLowerCase().includes(search.toLowerCase())),
  )

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Placementor
          </Link>
          <div className="flex items-center space-x-6 text-gray-600">
            <Link to="/" className="hover:text-blue-600">
              Home
            </Link>
            <Link to="/" className="hover:text-blue-600">
              About
            </Link>
            <Link to="/" className="hover:text-blue-600">
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        {/* Header and Search */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            placment eperience from seniors
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Browse through interviews from various companies and roles and gain knowledge from your
            seniors.
          </p>
          <div className="mt-8 max-w-lg mx-auto">
            <input
              placeholder="Search by company, role, or job type..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              type="text"
              className="w-full px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            />
          </div>
        </div>

        {/* Grid container */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredInfo.map((item) => (
            <Link
              key={item._id}
              to={`/${item.slug.current}`}
              className="block bg-white rounded-lg border border-gray-200 shadow-sm hover:shadow-lg hover:border-blue-400 transition-shadow duration-300"
            >
              <div className="p-6 flex flex-col items-center text-center">
                {item.companyLogo && (
                  <img
                    src={urlFor(item.companyLogo).width(80).url()}
                    alt={`${item.company} logo`}
                    className="h-16 w-20 object-contain mb-4"
                  />
                )}
                <h2 className="text-xl font-bold text-gray-900">{item.name}</h2>
                <p className="text-blue-600 font-semibold mt-1">{item.company}</p>
                <p className="text-gray-500 text-sm mt-1">{item.role}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Home
