import React from 'react';

const VideoPlayer = ({ videoKey }) => {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 text-white">Trailer</h2>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src={`https://www.youtube.com/embed/${videoKey}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
        ></iframe>
      </div>
    </section>
  );
};

export default VideoPlayer;