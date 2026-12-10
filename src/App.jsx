
import React, { useState } from 'react';
import VIDEO from './YOUTUBE/video.json';
import VideoPlayer from './Components/VideoPlayer';
import Container from './Components/Container';
import WatchPage from './Components/WatchPage';
import './app.css';
import { useTheme } from './Context/ThemeContext';

const App = () => {
  const { theme } = useTheme();
  const [videos, setVideos] = useState(VIDEO);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [activeNav, setActiveNav] = useState('Home');

  const handleClick = (data) => {
    setSelectedVideo(data);
  };

  const filteredVideos = videos.filter((data) => {
    const matchesSearch = data.title.toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || data.category === category;

    return matchesSearch && matchesCategory;
  });

  
return (
  <div className="app" data-theme={theme}>

    <VideoPlayer
  search={search}
  setSearch={setSearch}
  videos={videos}
  onSelectVideo={handleClick}
/>

    {selectedVideo ? (

      <WatchPage
        selected={selectedVideo}
        videos={videos}
        fun={handleClick}
        goHome={() => setSelectedVideo(null)}
      />

    ) : (

      <Container
        max={filteredVideos}
        fun={handleClick}
        selected={selectedVideo}
        category={category}
        setCategory={setCategory}
        activeNav={activeNav}
        setActiveNav={setActiveNav}
      />

    )}

  </div>
);

};

export default App;
