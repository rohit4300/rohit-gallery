import React, { useEffect, useState } from 'react'
import ListPhotos from './components/ListPhotos'
import Form from './components/Form'
import './style/gallery.css'

const App = () => {
  const [photos, setPhotos] = useState([])
  const [isModalActive, setIsModalActive] = useState(false)
  const [editPhoto, setEditPhoto] = useState({})
  const [message, setMessage] = useState('')

  async function getPhotos() {
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/photos')
      const data = await res.json()
      const firstPhotos = data.slice(0, 8)
      setPhotos(firstPhotos)
      localStorage.setItem('photos', JSON.stringify(firstPhotos))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    const savedPhotos = localStorage.getItem('photos')
    if (savedPhotos !== null) {
      setPhotos(JSON.parse(savedPhotos))
    } else {
      getPhotos()
    }
  }, [])

  function addPhoto(data) {
    const newPhoto = {
      id: Date.now(),
      title: data.title,
      url: data.url,
      thumbnailUrl: data.url
    }
    const updatedList = [newPhoto, ...photos]
    setPhotos(updatedList)
    localStorage.setItem('photos', JSON.stringify(updatedList))
    setIsModalActive(false)
    setMessage('Picture added successfully!')
  }

  function updatePhoto(updatedData) {
    const updatedList = photos.map((p) => {
      if (p.id === editPhoto.id) {
        return {
          ...p,
          title: updatedData.title,
          url: updatedData.url,
          thumbnailUrl: updatedData.url
        }
      }
      return p
    })
    setPhotos(updatedList)
    localStorage.setItem('photos', JSON.stringify(updatedList))
    setEditPhoto({})
    setMessage('Picture updated successfully!')
  }

  function deletePhoto(id) {
    const ok = window.confirm('Are you sure you want to delete this picture?')
    if (!ok) {
      return
    }
    const updatedList = photos.filter((p) => p.id !== id)
    setPhotos(updatedList)
    localStorage.setItem('photos', JSON.stringify(updatedList))
    setMessage('Picture deleted successfully!')
  }

  function openAddModal() {
    setEditPhoto({})
    setMessage('')
    setIsModalActive(true)
  }

  function openEditModal(photo) {
    setIsModalActive(false)
    setMessage('')
    setEditPhoto(photo)
  }

  function closeModal() {
    setIsModalActive(false)
    setEditPhoto({})
  }

  return (
    <div className="container">
      <h2>Picture Gallery</h2>
      <div className="top-bar">
        <button onClick={openAddModal}>Add Picture</button>
      </div>

      {
        message && <p className="success-msg">{message}</p>
      }

      {
        isModalActive && (
          <Form
            addPhoto={addPhoto}
            closeModal={closeModal}
          />
        )
      }

      {
        editPhoto.id && (
          <Form
            closeModal={closeModal}
            editPhoto={editPhoto}
            updatePhoto={updatePhoto}
          />
        )
      }

      <ListPhotos
        photos={photos}
        deletePhoto={deletePhoto}
        openEditModal={openEditModal}
      />
    </div>
  )
}

export default App
