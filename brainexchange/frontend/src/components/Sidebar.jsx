import React from 'react';
import SidebarOptions from './SidebarOptions';
import {
  Public as PublicIcon,
  History as HistoryIcon,
  Business as BusinessIcon,
  Psychology as PsychologyIcon,
  MusicNote as MusicIcon,
  Science as ScienceIcon,
  HealthAndSafety as HealthIcon,
  Computer as TechIcon
} from '@mui/icons-material';

const categories = [
  { name: "Public", icon: <PublicIcon className="mr-2" /> },
  { name: "History", icon: <HistoryIcon className="mr-2" /> },
  { name: "Business", icon: <BusinessIcon className="mr-2" /> },
  { name: "Psychology", icon: <PsychologyIcon className="mr-2" /> },
  { name: "Music", icon: <MusicIcon className="mr-2" /> },
  { name: "Science", icon: <ScienceIcon className="mr-2" /> },
  { name: "Health", icon: <HealthIcon className="mr-2" /> },
  { name: "Technology", icon: <TechIcon className="mr-2" /> }
];

const Sidebar = ({ selectedCategory, setSelectedCategory }) => {
  return (
    <div className="mt-2.5 w-64 bg-gray-700 rounded-lg shadow-md p-4 fixed">
      <h2 className="text-xl font-bold mb-4 text-white bg-gray-700">Categories</h2>
      <div className="space-y-2">
        {categories.map((category) => (
          <div
            key={category.name}
            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all duration-200 ${
              selectedCategory === category.name
              ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-gray-900 text-white'
                // ? 'bg-blue-100 text-blue-600'
                // : 'hover:bg-gray-100 text-gray-700'
            }`}
            onClick={() => setSelectedCategory(category.name)}
          >
            {category.icon}
            <span className="font-medium">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
