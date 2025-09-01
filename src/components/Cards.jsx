import React from 'react';
import { BookOpen, User, Calendar } from 'lucide-react';
import { PrimaryButton } from './Buttons';

export const ResourceCard = ({ resource }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg border-2 border-gray-200 hover:border-red-500 hover:shadow-xl transition-all duration-300">
      <div className="relative">
        <div className="w-full h-48 bg-red-100 rounded-t-lg flex items-center justify-center">
          <BookOpen className="h-16 w-16 text-red-600" />
        </div>
        <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-sm font-bold">
          {resource.genre.toUpperCase()}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-black line-clamp-2">{resource.title}</h3>
        <div className="flex items-center mb-2">
          <User className="h-4 w-4 text-gray-600 mr-2" />
          <p className="text-gray-700 font-semibold">{resource.author}</p>
        </div>
        <div className="flex items-center mb-2">
          <Calendar className="h-4 w-4 text-gray-600 mr-2" />
          <p className="text-gray-600">{resource.published}</p>
        </div>
        <div className="flex items-center mb-3">
          <BookOpen className="h-4 w-4 text-gray-600 mr-2" />
          <p className="text-gray-600">{resource.pages} pages</p>
        </div>
        <p className="text-gray-700 mb-4 text-sm line-clamp-3 font-medium">{resource.description}</p>
        <div className="border-t pt-4">
          <p className="text-sm text-gray-600 mb-2">
            <strong>Publisher:</strong> {resource.publisher}
          </p>
          <PrimaryButton to={`/resources/${resource.id}`} icon={<BookOpen className="h-5 w-5" />}>
            READ NOW
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="bg-white p-8 rounded-lg shadow-lg border-l-4 border-red-600 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-black">{title}</h3>
      <p className="text-gray-700 font-medium">{description}</p>
    </div>
  );
};