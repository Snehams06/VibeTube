
import React from 'react';
import PrintData from './PrintData';

import {
  MdThumbUp,
  MdShare,
  MdPlaylistAdd,
  MdArrowBack
} from 'react-icons/md';

const WatchPage = ({ selected, videos, fun, goHome }) => {

  if (!selected) {
    return <h2>No video selected</h2>;
  }

  return (
    <div className="watch-page">

      <button className="back-button" onClick={goHome}>
        <MdArrowBack /> Back to Home
      </button>

      <div className="watch-layout">

        {/* LEFT SIDE - SELECTED VIDEO */}

        <main className="watch-main">

          <div className="watch-video">
            <iframe
              src={selected.url}
              title={selected.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>

          <h2>{selected.title}</h2>

          <div className="watch-channel">

            <div className="channel-avatar">
              {(selected.channel || 'V').charAt(0)}
            </div>

            <div>
              <h4>{selected.channel || 'VibeTube'}</h4>
              <p>Video creator</p>
            </div>

            <button className="subscribe-btn">
              Subscribe
            </button>

          </div>

          <div className="watch-actions">
            <button><MdThumbUp /> Like</button>
            <button><MdShare /> Share</button>
            <button><MdPlaylistAdd /> Save</button>
          </div>

          <div className="description">
            <b>
              {selected.views || '0'} views · {selected.time || 'Recently uploaded'}
            </b>

            <p>{selected.title}</p>

            Enjoy watching on VibeTube!
          </div>

        </main>

        {/* RIGHT SIDE - RECOMMENDED VIDEOS */}

        <aside className="recommendations">

          <h3>Recommended Videos</h3>

          {videos
            .filter(video => video.id !== selected.id)
            .map(video => (
              <PrintData
                key={video.id}
                magic={video}
                funn={fun}
                compact={true}
              />
            ))}

        </aside>

      </div>

    </div>
  );
};

export default WatchPage;
