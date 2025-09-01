import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Hammer, Star, Sword, BookOpen, Users, Globe, Zap, Shield, Heart, ArrowRight, Target, Award } from 'lucide-react';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';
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

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-br from-red-600 to-red-800 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8 flex justify-center items-center space-x-6">
          <Hammer className="h-16 w-16 animate-pulse" />
          <Star className="h-20 w-20 text-yellow-300 animate-pulse" />
          <Sword className="h-16 w-16 animate-pulse" />
        </div>

        <h1 className="text-6xl md:text-8xl font-black mb-6">
          <span className="text-yellow-300">REVOLUTIONARY</span><br />
          <span className="text-white">EDUCATION</span>
        </h1>

        <h2 className="text-3xl md:text-5xl font-bold mb-8">
          LEARN • ORGANIZE • REVOLUTIONIZE
        </h2>

        <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto font-semibold">
          <strong>COMPREHENSIVE MARXIST EDUCATION FOR THE WORKING CLASS</strong><br />
          Master the theories of Marx, Engels, Lenin, and other revolutionary thinkers
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col items-center">
            <Globe className="h-12 w-12 mb-3 text-yellow-300" />
            <span className="text-lg font-bold">GLOBAL REACH</span>
          </div>
          <div className="flex flex-col items-center">
            <Target className="h-12 w-12 mb-3 text-yellow-300" />
            <span className="text-lg font-bold">FOCUSED THEORY</span>
          </div>
          <div className="flex flex-col items-center">
            <Award className="h-12 w-12 mb-3 text-yellow-300" />
            <span className="text-lg font-bold">QUALITY CONTENT</span>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="h-12 w-12 mb-3 text-yellow-300" />
            <span className="text-lg font-bold">RAPID ACCESS</span>
          </div>
        </div>
      </div>
    </section>
  );
};

const HomePage = () => {
  const features = [
    {
      icon: <BookOpen className="h-12 w-12 text-red-600" />,
      title: "COMPREHENSIVE THEORY",
      description: "Master the complete works of Marx, Engels, Lenin, Stalin, Mao, and contemporary revolutionary thinkers"
    },
    {
      icon: <Users className="h-12 w-12 text-red-600" />,
      title: "CLASS STRUGGLE ANALYSIS",
      description: "Deep dive into historical and contemporary class struggle, revolutionary movements, and workers' liberation"
    },
    {
      icon: <Globe className="h-12 w-12 text-red-600" />,
      title: "INTERNATIONAL PERSPECTIVE",
      description: "Study revolutionary movements worldwide, from the Paris Commune to modern socialist states"
    },
    {
      icon: <Zap className="h-12 w-12 text-red-600" />,
      title: "DIALECTICAL MATERIALISM",
      description: "Understand the philosophical foundations of Marxist thought and scientific socialism"
    },
    {
      icon: <Shield className="h-12 w-12 text-red-600" />,
      title: "ANTI-IMPERIALISM",
      description: "Analyze capitalist imperialism and learn strategies for anti-imperialist struggle"
    },
    {
      icon: <Heart className="h-12 w-12 text-red-600" />,
      title: "SOLIDARITY BUILDING",
      description: "Connect theory to practice through community organizing and international solidarity"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <SEOHead 
        title="Home"
        description="MarxistNow! - Comprehensive educational platform for learning Marxism, Socialism, and Communist theory. Revolutionary education for the working class."
        keywords="marxist education, socialist theory, communist learning, revolutionary education, workers education, marxist platform"
        canonical="https://marxistnow.vercel.app"
      />

      <HeroSection />

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-6xl font-black mb-6">
              <span className="text-red-600">WHY CHOOSE</span> <span className="text-black">MARXISTNOW!</span>
            </h2>
            <p className="text-xl md:text-2xl font-semibold max-w-3xl mx-auto">
              <strong>THE MOST COMPREHENSIVE REVOLUTIONARY EDUCATION PLATFORM</strong>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={index} icon={feature.icon} title={feature.title} description={feature.description} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="flex justify-center items-center mb-8 space-x-4">
            <Star className="h-12 w-12 text-yellow-400 animate-pulse" />
            <Sword className="h-12 w-12 text-red-500 animate-pulse" />
            <Star className="h-12 w-12 text-yellow-400 animate-pulse" />
          </div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-red-500">JOIN THE REVOLUTION</span><br />
            <span className="text-yellow-400">EDUCATE YOURSELF TODAY!</span>
          </h2>

          <p className="text-xl mb-8 font-semibold">
            <strong>ACCESS THOUSANDS OF REVOLUTIONARY DOCUMENTS, BOOKS, AND RESOURCES</strong>
          </p>

          <PrimaryButton to="/resources" icon={<ArrowRight className="h-6 w-6" />}>
            EXPLORE RESOURCES NOW
          </PrimaryButton>
        </div>
      </section>
    </div>
  );
};

export default HomePage;