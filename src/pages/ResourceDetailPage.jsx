import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BookOpen, Download, ArrowLeft } from 'lucide-react';
import { PrimaryButton } from '../components/Buttons';
import { resources } from '../data/resources';

const ResourceDetailPage = () => {
  const { id } = useParams();
  const resource = resources.find(r => r.id === parseInt(id));

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!resource) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <BookOpen className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-gray-600 mb-2">Resource Not Found</h3>
          <Link to="/resources" className="text-red-600 hover:underline flex items-center justify-center">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Resources
          </Link>
        </div>
      </div>
    );
  }

  const isLocalPDF = resource.downloadUrl.startsWith('/pdfs/');

  return (
    <div className="min-h-screen bg-white py-12">
      <div className="max-w-4xl mx-auto px-4">
        <Link to="/resources" className="text-red-600 hover:underline flex items-center mb-8">
          <ArrowLeft className="mr-2 h-5 w-5" />
          Back to Resources
        </Link>

        <div className="bg-white rounded-lg shadow-lg border-2 border-red-500 p-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="w-full h-64 bg-red-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-16 w-16 text-red-600" />
              </div>
            </div>
            <div className="md:w-2/3">
              <h2 className="text-3xl font-bold text-black mb-4">{resource.title}</h2>
              <p className="text-gray-700 font-semibold mb-2">Author: {resource.author}</p>
              <p className="text-gray-600 mb-2">Published: {resource.published}</p>
              <p className="text-gray-600 mb-2">Publisher: {resource.publisher}</p>
              <p className="text-gray-600 mb-2">Pages: {resource.pages}</p>
              <p className="text-gray-600 mb-4">Language: {resource.language}</p>
              <p className="text-gray-700 font-medium mb-6">{resource.description}</p>

              {isLocalPDF ? (
                <div>
                  <iframe
                    src={resource.downloadUrl}
                    title={resource.title}
                    className="w-full h-96 border-2 border-gray-300 rounded-lg mb-4"
                  />
                  <div className="flex gap-4">
                    <PrimaryButton href={resource.downloadUrl} icon={<BookOpen className="h-5 w-5" />}>
                      Read Now!
                    </PrimaryButton>
                    <PrimaryButton href={resource.downloadUrl} download icon={<Download className="h-5 w-5" />}>
                      Download PDF
                    </PrimaryButton>
                  </div>
                </div>
              ) : (
                <PrimaryButton href={resource.downloadUrl} icon={<BookOpen className="h-5 w-5" />}>
                  Read Online
                </PrimaryButton>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResourceDetailPage;