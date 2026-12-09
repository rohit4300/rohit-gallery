import React from 'react'

const Card = ({ photo, deletePhoto, openEditModal }) => {
  return (
    <div className="card">
      <img
        src={photo?.thumbnailUrl || photo?.url}
        alt={photo?.title}
      />
      <h4>{photo?.title}</h4>
      <div className="card-btns">
        <button onClick={() => openEditModal(photo)}>Edit</button>
        <button onClick={() => deletePhoto(photo.id)}>Delete</button>
      </div>
    </div>
  )
}

export default Card
