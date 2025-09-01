import React from 'react';
import { Helmet } from 'react-helmet-async';
import { BookOpen, Hammer, Star, Download, Globe, Target, Search, Filter, Mail, ExternalLink } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
import { ResourceCard } from '../components/Cards';
import { resources } from '../data/resources';

const SEOHead = ({ title, description, keywords, canonical }) => {
  const siteName = "MarxistNow!";
  const siteUrl = "https://marxistnow.vercel.app";

  return (
    <Helmet>
      <title>{title ? `${title} | ${siteName}` : `${siteName} - Educational Platform for Marxism, Socialism & Communist Theory`}</title>
      <meta name="title" content={title ? `${title} | ${siteName}` : `${siteName} - Educational Platform for Marxism, Socialism & Communist Theory`} />
      <meta name="description" content={description || "Comprehensive educational resources for learning Marxist theory, socialist principles, and communist ideology. Join the revolutionary education movement."} />
      <meta name="keywords" content={keywords || "marxism, socialism, communism, political theory, revolutionary education, workers rights, class struggle, dialectical materialism, historical materialism"} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="author" content="MarxistNow! Educational Platform" />
      <meta name="copyright" content="MarxistNow! 2024" />
      <meta name="rating" content="General" />
      <meta name="distribution" content="Global" />
      <link rel="canonical" href={canonical || siteUrl} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={canonical || siteUrl} />
      <meta property="og:title" content={title ? `${title} | ${siteName}` : `${siteName} - Revolutionary Education`} />
      <meta property="og:description" content={description || "Educational platform for Marxism, Socialism, and Communist theory"} />
      <meta property="og:image" content={`${siteUrl}/og-image.jpg`} />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:locale" content="en_US" />
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:url" content={canonical || siteUrl} />
      <meta property="twitter:title" content={title ? `${title} | ${siteName}` : `${siteName} - Revolutionary Education`} />
      <meta property="twitter:description" content={description || "Educational platform for Marxism, Socialism, and Communist theory"} />
      <meta property="twitter:image" content={`${siteUrl}/twitter-image.jpg`} />
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          "name": siteName,
          "description": "Educational platform for learning Marxism, Socialism, and Communist theory",
          "url": siteUrl,
          "logo": `${siteUrl}/logo.png`,
          "foundingDate": "2024",
          "educationalCredentialAwarded": "Educational Resources",
          "hasCredential": "Political Theory Education",
          "knowsAbout": ["Marxism", "Socialism", "Communism", "Political Theory", "Revolutionary Theory"],
          "teaches": ["Marxist Theory", "Socialist Principles", "Communist Ideology", "Historical Materialism", "Dialectical Materialism"]
        })}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "name": siteName,
          "url": siteUrl,
          "description": "Educational platform for Marxism, Socialism, and Communist theory",
          "inLanguage": "en-US",
          "isAccessibleForFree": true,
          "potentialAction": {
            "@type": "SearchAction",
            "target": `${siteUrl}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string"
          }
        })}
      </script>
    </Helmet>
  );
};

const ResourcesPage = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedGenre, setSelectedGenre] = React.useState('all');
  const [selectedYear, setSelectedYear] = React.useState('all');
  const [selectedCategory, setSelectedCategory] = React.useState('our-resources'); // Default to "our-resources"

  const genres = ['all', 'theory', 'history', 'economics', 'philosophy', 'biography', 'contemporary'];
  const years = ['all', '2020s', '2010s', '2000s', '1990s', '1980s', 'classic'];
  const categories = ['our-resources', 'classic']; // Categories for buttons

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || resource.genre === selectedGenre;
    const matchesYear = selectedYear === 'all' || 
                       (selectedYear === 'classic' && parseInt(resource.year) < 1950) ||
                       (selectedYear === '2020s' && parseInt(resource.year) >= 2020) ||
                       (selectedYear === '2010s' && parseInt(resource.year) >= 2010 && parseInt(resource.year) < 2020) ||
                       (selectedYear === '2000s' && parseInt(resource.year) >= 2000 && parseInt(resource.year) < 2010) ||
                       (selectedYear === '1990s' && parseInt(resource.year) >= 1990 && parseInt(resource.year) < 2000) ||
                       (selectedYear === '1980s' && parseInt(resource.year) >= 1980 && parseInt(resource.year) < 1990);
    const matchesCategory = resource.category === selectedCategory; // Filter by selected category
    return matchesSearch && matchesGenre && matchesYear && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="Revolutionary Resources"
        description="Access comprehensive Marxist resources including books, documents, and educational materials. Download PDFs of classic revolutionary texts and contemporary analysis."
        keywords="marxist books, communist texts, socialist resources, revolutionary documents, marxist pdfs, lenin books, marx books"
        canonical="https://marxistnow.vercel.app/resources"
      />

      <section className="bg-gradient-to-br from-black to-red-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-8 space-x-6">
            <BookOpen className="h-16 w-16 animate-pulse text-yellow-300" />
            <Hammer className="h-20 w-20 text-red-500" />
            <Star className="h-16 w-16 animate-pulse text-yellow-300" />
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-8">
            <span className="text-red-500">REVOLUTIONARY</span><br />
            <span className="text-yellow-300">RESOURCES</span>
          </h1>

          <p className="text-2xl md:text-3xl font-bold mb-8">
            <strong>COMPREHENSIVE MARXIST LIBRARY • FREE ACCESS • GLOBAL REVOLUTION</strong>
          </p>

          <div className="flex justify-center items-center space-x-6 text-xl font-semibold">
            <div className="flex items-center">
              <Download className="h-6 w-6 mr-2" />
              <span>{resources.length}+ DOCUMENTS</span>
            </div>
            <div className="flex items-center">
              <Globe className="h-6 w-6 mr-2" />
              <span>FREE ACCESS</span>
            </div>
            <div className="flex items-center">
              <Target className="h-6 w-6 mr-2" />
              <span>REVOLUTIONARY THEORY</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Category Buttons */}
          <div className="mb-8 flex justify-center space-x-4">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-4 text-lg font-bold rounded-lg transition-colors duration-200 ${
                  selectedCategory === category
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-red-500 hover:text-white'
                }`}
              >
                {category === 'our-resources' ? 'Our Resources' : 'Classic Study Books/Resources'}
              </button>
            ))}
          </div>

          {/* Other Filters */}
          <div className="bg-white p-8 rounded-lg shadow-lg border-l-8 border-red-600">
            <h2 className="text-3xl font-bold mb-6 flex items-center">
              <Search className="mr-3 h-8 w-8 text-red-600" />
              <span className="text-red-600">SEARCH REVOLUTIONARY TEXTS</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-lg font-bold mb-2">SEARCH BOOKS & AUTHORS</label>
                <input
                  type="text"
                  placeholder="Enter title or author name..."
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none text-lg"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div>
                <label className="block text-lg font-bold mb-2">FILTER BY GENRE</label>
                <select
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none text-lg"
                  value={selectedGenre}
                  onChange={(e) => setSelectedGenre(e.target.value)}
                >
                  {genres.map(genre => (
                    <option key={genre} value={genre}>
                      {genre.charAt(0).toUpperCase() + genre.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-lg font-bold mb-2">FILTER BY PERIOD</label>
                <select
                  className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:outline-none text-lg"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                >
                  {years.map(year => (
                    <option key={year} value={year}>
                      {year === 'all' ? 'All Periods' : year.charAt(0).toUpperCase() + year.slice(1)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <p className="text-lg font-semibold">
                <strong>SHOWING {filteredResources.length} REVOLUTIONARY TEXTS</strong>
              </p>
              <div className="flex items-center space-x-2">
                <Filter className="h-6 w-6 text-red-600" />
                <span className="font-semibold">FILTERS ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredResources.map((resource) => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-600 mb-2">NO RESOURCES FOUND</h3>
              <p className="text-gray-600">Try adjusting your search terms or filters</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-black text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="flex justify-center items-center mb-8 space-x-4">
            <Hammer className="h-12 w-12 text-red-500 animate-pulse" />
            <Star className="h-12 w-12 text-yellow-400 animate-pulse" />
            <Star className="h-12 w-12 text-red-500 animate-pulse" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-red-500">KNOWLEDGE IS POWER!</span><br />
            <span className="text-yellow-400">ARM YOURSELF WITH THEORY!</span>
          </h2>

          <p className="text-xl mb-8 font-semibold">
            <strong>ACCESS MORE REVOLUTIONARY RESOURCES • JOIN OUR EDUCATIONAL MOVEMENT</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <PrimaryButton icon={<Mail className="h-6 w-6" />}>
              SUBSCRIBE FOR UPDATES
            </PrimaryButton>
            <SecondaryButton icon={<ExternalLink className="h-6 w-6" />}>
              SUGGEST RESOURCES
            </SecondaryButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;