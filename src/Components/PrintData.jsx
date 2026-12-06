
import React from 'react';
import { MdVerified } from 'react-icons/md';
import { BsThreeDotsVertical } from 'react-icons/bs';

const PrintData = ({ funn, magic, compact }) => {
  return (
    <div
      className={`video-card ${compact ? 'compact-card' : ''}`}
      onClick={() => funn(magic)}
    >
      <div className="thumbnail-container">
        <img
          src={magic.thumbnail}
          alt={magic.title}
          className="thumbnail"
        />
        <span className="duration">
          {magic.duration}
        </span>
      </div>

      <div className="video-info">

        {!compact && (
          <div className="channel-avatar">
            {magic.channel.charAt(0)}
          </div>
        )}

        <div className="video-text">
          <h3>{magic.title}</h3>

          <p className="channel-name">
            {magic.channel}
            <MdVerified className="verified" />
          </p>

          <p className="video-stats">
            {magic.views} views · {magic.time}
          </p>
        </div>

        {compact && (
          <BsThreeDotsVertical className="more-icon" />
        )}

      </div>
    </div>
  );
};

export default PrintData;
