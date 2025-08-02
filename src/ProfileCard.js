import React from 'react';

const ProfileCard = ({ name, role, about, image }) => {
  return (
    <div className="profile-card">
      <img src={image} alt="Profile" className="profile-img" />
      <h2>{name}</h2>
      <h4>{role}</h4>
      <p>{about}</p>
      <button>Contact</button>
    </div>
  );
};

export default ProfileCard;
