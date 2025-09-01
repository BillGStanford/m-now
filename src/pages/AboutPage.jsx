import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Sword, Users, Shield, Target, Globe, Hammer, Star, BookOpen, Zap } from 'lucide-react';
import { FeatureCard } from '../components/Cards';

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

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="About Us"
        description="Learn about MarxistNow! - Our mission to provide comprehensive Marxist education and revolutionary theory to the working class worldwide."
        keywords="about marxistnow, marxist organization, socialist education, revolutionary platform, communist learning"
        canonical="https://marxistnow.vercel.app/about"
      />

      <section className="bg-gradient-to-r from-red-600 to-black text-white py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-8 space-x-6">
            <Sword className="h-16 w-16 animate-pulse" />
            <Users className="h-20 w-20 text-yellow-300" />
            <Shield className="h-16 w-16 animate-pulse" />
          </div>

          <h1 className="text-6xl md:text-7xl font-black mb-8">
            <span className="text-yellow-300">ABOUT</span> <span className="text-white">MARXISTNOW!</span>
          </h1>

          <p className="text-2xl md:text-3xl font-bold">
            <strong>REVOLUTIONARY EDUCATION • WORKERS' LIBERATION • GLOBAL SOLIDARITY</strong>
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black mb-8">
              <span className="text-red-600">OUR REVOLUTIONARY</span> <span className="text-black">MISSION</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
                <Target className="h-10 w-10 text-red-600 mr-4" />
                <h3 className="text-3xl font-bold">EDUCATE THE MASSES</h3>
              </div>
              <p className="text-lg mb-6 font-medium">
                <strong>MarxistNow!</strong> is dedicated to providing comprehensive, accessible education in Marxist theory, 
                socialist principles, and communist ideology. We believe that <strong>KNOWLEDGE IS POWER</strong> and that 
                the working class must be armed with revolutionary theory to achieve liberation.
              </p>

              <div className="flex items-center mb-6">
                <Globe className="h-10 w-10 text-red-600 mr-4" />
                <h3 className="text-3xl font-bold">GLOBAL SOLIDARITY</h3>
              </div>
              <p className="text-lg mb-6 font-medium">
                Our platform connects revolutionary thinkers worldwide, fostering <strong>INTERNATIONAL SOLIDARITY</strong> 
                among workers and oppressed peoples. We study successful revolutionary movements and apply their lessons 
                to contemporary struggles for justice and equality.
              </p>
            </div>

            <div className="bg-red-50 p-8 rounded-lg border-l-8 border-red-600">
              <div className="text-center mb-6">
                <Hammer className="h-16 w-16 text-red-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-red-600">CORE PRINCIPLES</h3>
              </div>

              <ul className="space-y-4 text-lg">
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-3" />
                  <strong>Scientific Socialism</strong>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-3" />
                  <strong>Workers' Democracy</strong>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-3" />
                  <strong>Anti-Imperialism</strong>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-3" />
                  <strong>Class Struggle</strong>
                </li>
                <li className="flex items-center">
                  <Star className="h-6 w-6 text-yellow-500 mr-3" />
                  <strong>International Solidarity</strong>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-5xl font-black text-center mb-16">
            <span className="text-red-600">REVOLUTIONARY</span> <span className="text-black">VALUES</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="h-16 w-16 text-red-600" />}
              title="EDUCATION"
              description="FREE, COMPREHENSIVE, AND ACCESSIBLE revolutionary education for all workers and oppressed peoples."
            />
            <FeatureCard
              icon={<Users className="h-16 w-16 text-red-600" />}
              title="SOLIDARITY"
              description="WORKERS OF THE WORLD, UNITE! Building international solidarity against capitalist oppression."
            />
            <FeatureCard
              icon={<Zap className="h-16 w-16 text-red-600" />}
              title="ACTION"
              description="THEORY INTO PRACTICE - Connecting revolutionary education to real-world organizing and struggle."
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-black mb-8">
            <span className="text-red-600">REVOLUTIONARY</span> <span className="text-black">EDUCATORS</span>
          </h2>

          <div className="bg-red-50 p-12 rounded-lg border-l-8 border-red-600">
            <div className="flex justify-center items-center mb-8 space-x-4">
              <Hammer className="h-12 w-12 text-red-600" />
              <Users className="h-12 w-12 text-yellow-500" />
              <Shield className="h-12 w-12 text-red-600" />
            </div>

            <p className="text-xl font-bold mb-6">
              <strong>OUR COLLECTIVE OF REVOLUTIONARY EDUCATORS</strong>
            </p>
            <p className="text-lg text-gray-700 font-medium">
              MarxistNow! is powered by a dedicated collective of revolutionary educators, theorists, and activists 
              committed to spreading <strong>MARXIST-LENINIST EDUCATION</strong> worldwide. Our team includes scholars, 
              workers, and organizers from diverse backgrounds united in the struggle for <strong>WORKERS' LIBERATION</strong>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;