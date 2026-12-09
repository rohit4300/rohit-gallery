import React, { useState } from 'react'

const Form = ({ addPhoto, closeModal, editPhoto, updatePhoto }) => {
  const [formData, setFormData] = useState({
    title: editPhoto?.title || '',
    url: editPhoto?.thumbnailUrl || editPhoto?.url || ''
  })

  const [errors, setErrors] = useState({
    title: '',
    url: ''
  })

  function handleChange(e) {
    const { name, value } = e.target
    setFormData((data) => ({
      ...data,
      [name]: value
    }))
    setErrors((err) => ({
      ...err,
      [name]: ''
    }))
  }

  function isValidUrl(value) {
    const trimmed = value.trim()
    if (!trimmed.startsWith('http://') && !trimmed.startsWith('https://')) {
      return false
    }
    try {
      new URL(trimmed)
      return true
    } catch {
      return false
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    const newErrors = { title: '', url: '' }

    if (!formData.title.trim()) {
      newErrors.title = 'Picture title is required'
    }

    if (!formData.url.trim()) {
      newErrors.url = 'Picture URL is required'
    } else if (!isValidUrl(formData.url)) {
      newErrors.url = 'Please enter a valid image URL (starting with http:// or https://)'
    }

    if (newErrors.title || newErrors.url) {
      setErrors(newErrors)
      return
    }

    const cleanData = {
      title: formData.title.trim(),
      url: formData.url.trim()
    }

    if (editPhoto?.id) {
      updatePhoto(cleanData)
    } else {
      addPhoto(cleanData)
    }
  }

  return (
    <div className="modal-bg">
      <form onSubmit={handleSubmit}>
        <h2>{editPhoto?.id ? 'Edit Picture' : 'Add Picture'}</h2>

        <label>Picture Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter picture title"
          value={formData.title}
          onChange={handleChange}
        />
        {errors.title && <p className="error-msg">{errors.title}</p>}

        <label>Picture URL</label>
        <input
          type="text"
          name="url"
          placeholder="Enter image URL"
          value={formData.url}
          onChange={handleChange}
        />
        {errors.url && <p className="error-msg">{errors.url}</p>}

        <div className="form-btns">
          <button type="submit">
            {editPhoto?.id ? 'Update' : 'Add'}
          </button>
          <button type="button" onClick={closeModal}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default Form
