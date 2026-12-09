import React from 'react'
import Card from './Card'

const ListPhotos = ({ photos, deletePhoto, openEditModal }) => {
  if (photos.length === 0) {
    return (
      <p className="empty-msg">
        No pictures in the gallery. Click "Add Picture" to add one.
      </p>
    )
  }

  return (
    <div className="gallery-grid">
      {photos.map((photo) => (
        <Card
          key={photo.id}
          photo={photo}
          deletePhoto={deletePhoto}
          openEditModal={openEditModal}
        />
      ))}
    </div>
  )
}

export default ListPhotos
