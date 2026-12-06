
import React from 'react';
import PrintData from './PrintData';

import {
  MdHome,
  MdOutlineVideoLibrary,
  MdHistory,
  MdOutlineSubscriptions,
  MdThumbUp
} from 'react-icons/md';

const Container = ({
  max,
  fun,
  selected,
  category,
  setCategory,
  activeNav,
  setActiveNav
}) => {

  const categories = [
    'All',
    'Music',
    'Movies',
    'Coding',
    'Gaming'
  ];

  const menu = [
    { name: 'Home', icon: <MdHome /> },
    { name: 'Shorts', icon: <MdOutlineVideoLibrary /> },
    { name: 'Subscriptions', icon: <MdOutlineSubscriptions /> },
    { name: 'History', icon: <MdHistory /> },
    { name: 'Liked Videos', icon: <MdThumbUp /> }
  ];

  return (
    <div className="main-layout">

      <aside className="sidebar">

        {menu.map((item) => (
          <div
            key={item.name}
            className={`sidebar-item ${
              activeNav === item.name ? 'active' : ''
            }`}
            onClick={() => setActiveNav(item.name)}
          >
            {item.icon}
            <span>{item.name}</span>
          </div>
        ))}

      </aside>

      <main className="content">

        <div className="categories">

          {categories.map((item) => (
            <button
              key={item}
              className={category === item ? 'category active' : 'category'}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}

        </div>

        <h2 className="section-title">
          {activeNav === 'Home' ? 'Recommended for you' : activeNav}
        </h2>

        {max.length > 0 ? (
          <div className="video-grid">

            {max.map((data) => (
              <PrintData
                key={data.id}
                funn={fun}
                magic={data}
                selected={selected?.id === data.id}
              />
            ))}

          </div>
        ) : (
          <div className="no-results">
            <h2>No videos found!</h2>
            <p>Try searching with another keyword.</p>
          </div>
        )}

      </main>

    </div>
  );
};

export default Container;
