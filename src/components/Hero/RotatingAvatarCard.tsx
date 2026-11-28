import React from 'react';
import { TransparentAvatar } from './TransparentAvatar';
import './RotatingAvatarCard.css';

interface RotatingAvatarCardProps {
  avatarSrc?: string;
  name?: string;
  role?: string;
  useTransparent?: boolean;
}

export const RotatingAvatarCard: React.FC<RotatingAvatarCardProps> = ({
  avatarSrc,
  name = 'Aadithya R',
  role = 'Web Developer',
  useTransparent = false,
}) => {
  const defaultAvatar = `${import.meta.env.BASE_URL}avatar_transparent.svg`;
  const imgSrc = avatarSrc || defaultAvatar;

  return (
    <div className="rotating-avatar-wrapper">
      <div className="avatar-card-inner">
        {/* Soft glowing aura behind avatar */}
        <div className="avatar-bg-glow" />

        {/* Main Circular Container */}
        <div className="circle-frame-container">
          <div className="avatar-ring-glow" />

          {/* Central Circular Avatar Photo Frame */}
          <div className="avatar-img-circle-wrap">
            {useTransparent ? (
              <TransparentAvatar
                src={imgSrc}
                alt={name}
                className="avatar-circle-img"
                cropPercent={0.48}
              />
            ) : (
              <img
                src={imgSrc}
                alt={name}
                className="avatar-circle-img"
              />
            )}
          </div>

          {/* Bottom Overlay Pill Badge */}
          <div className="avatar-name-badge">
            <h3 className="badge-name">{name}</h3>
            <span className="badge-role">
              <span className="role-dot" /> {role}
            </span>
          </div>

          {/* Glowing platform reflection below badge */}
          <div className="avatar-platform-glow" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
};
