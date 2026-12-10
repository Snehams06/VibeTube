
import React from 'react';
import { useTheme } from "../Context/ThemeContext";
import { MdDarkMode, MdLightMode } from 'react-icons/md';

import {
  IoReorderThreeOutline,
  IoSearchOutline,
  IoMicOutline,
  IoNotificationsOutline,
  IoVideocamOutline
} from 'react-icons/io5';

import { FaPlay } from 'react-icons/fa';

const VideoPlayer = ({ search, setSearch, videos, onSelectVideo }) => {

  const suggestions = videos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase().trim())
  ).slice(0, 6);

  const handleSuggestionClick = (video) => {
    onSelectVideo(video);
    setSearch('');
  };
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="navbar">

      <div className="nav-left">
        <IoReorderThreeOutline className="menu-icon" />

        <div className="brand">
          <div className="brand-icon">
            <FaPlay />
          </div>
          <span>Vibe<span className="brand-red">Tube</span></span>
        </div>
      </div>

      <div
        className="search-container"
        style={{ position: 'relative' }}
      >

        <div className="search-box">
          <input
            type="text"
            placeholder="Search videos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="search-button">
            <IoSearchOutline />
          </button>
        </div>

        {search.trim() !== '' && (
          <div
            style={{
              position: 'absolute',
              top: '52px',
              left: '0',
              width: 'calc(100% - 54px)',
              backgroundColor: '#202020',
              border: '1px solid #383838',
              borderRadius: '12px',
              padding: '8px 0',
              zIndex: 99999,
              display: 'block',
              boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
              overflow: 'hidden'
            }}
          >

            {suggestions.length > 0 ? (
              suggestions.map((video) => (
                <button
                  key={video.id}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleSuggestionClick(video)}
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                    width: '100%',
                    height: '44px',
                    padding: '0 16px',
                    background: 'transparent',
                    border: 'none',
                    color: '#ffffff',
                    textAlign: 'left',
                    cursor: 'pointer',
                    fontSize: '14px',
                    gap: '12px',
                    whiteSpace: 'nowrap'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#383838';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }}
                >
                  <IoSearchOutline style={{ color: '#aaaaaa', flexShrink: 0 }} />

                  <span style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    {video.title}
                  </span>
                </button>
              ))
            ) : (
              <div style={{
                padding: '14px 16px',
                color: '#aaaaaa',
                fontSize: '14px'
              }}>
                No matching videos found
              </div>
            )}

          </div>
        )}

        <button className="mic-button">
          <IoMicOutline />
        </button>

      </div>

      
<div className="nav-right">
  <IoVideocamOutline />
  <IoNotificationsOutline />

  <button
    className="theme-toggle"
    onClick={toggleTheme}
    title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
  >
    {theme === "dark" ? <MdLightMode /> : <MdDarkMode />}
    <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
  </button>

  <div className="profile">
    V
  </div>
</div>


    </nav>
  );
};

export default VideoPlayer;
