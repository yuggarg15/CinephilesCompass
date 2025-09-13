import React from 'react';
import { getImageUrl } from '../../../api/tmdbApi';
import placeholder from '../../../assets/placeholder.png';

const CastList = ({ cast }) => {
  if (!cast |

| cast.length === 0) return null;

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 text-white">Top Billed Cast</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {cast.slice(0, 12).map(member => (
          <div key={member.cast_id} className="bg-gray-800 rounded-lg overflow-hidden shadow-md">
            <img 
              src={getImageUrl(member.profile_path, 'w185') || placeholder} 
              alt={member.name}
              className="w-full h-48 object-cover"
              loading="lazy"
            />
            <div className="p-2">
              <p className="font-bold text-sm text-white">{member.name}</p>
              <p className="text-xs text-gray-400">{member.character}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CastList;