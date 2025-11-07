'use client'

import { useState } from 'react'

export default function Home() {
  const [loading, setLoading] = useState(false)
  const [imageUrl, setImageUrl] = useState('')
  const [error, setError] = useState('')

  const prompt = "A beautiful African American young woman named LeeLee in a professional studio setting. She is wearing a stylish royal blue fresh outfit with luxurious diamond-encrusted headphones and holding a professional microphone. She is sitting confidently in front of her 'LeeLee Studio' setup. The background features a seamless royal blue backdrop with an elegant white rose pattern. Professional studio lighting, high-end photography, detailed, 8k quality, cinematic composition."

  const generateImage = async () => {
    setLoading(true)
    setError('')
    setImageUrl('')

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setImageUrl(data.imageUrl)
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating the image')
    } finally {
      setLoading(false)
    }
  }

  const downloadImage = async () => {
    if (!imageUrl) return

    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'leelee-studio.png'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      console.error('Error downloading image:', err)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🎤 LeeLee Studio</h1>
        <p>AI Image Generator</p>
      </div>

      <div className="card">
        <div className="prompt-box">
          <h3>Image Prompt:</h3>
          <p>{prompt}</p>
        </div>

        <button
          className="generate-btn"
          onClick={generateImage}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate LeeLee Studio Image'}
        </button>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Creating your image... This may take 10-30 seconds</p>
          </div>
        )}

        {error && (
          <div className="error">
            <strong>Error:</strong> {error}
          </div>
        )}

        {imageUrl && (
          <div className="image-container">
            <img src={imageUrl} alt="LeeLee Studio" />
            <br />
            <button className="download-btn" onClick={downloadImage}>
              Download Image
            </button>
          </div>
        )}

        <div className="info-box">
          <h3>ℹ️ Note:</h3>
          <p>This app uses OpenAI's DALL-E 3 to generate images based on your prompt.</p>
          <p>To use this app, you need to set the <strong>OPENAI_API_KEY</strong> environment variable in your Vercel project settings.</p>
          <p>Get your API key from: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" style={{color: '#2c5282', textDecoration: 'underline'}}>https://platform.openai.com/api-keys</a></p>
        </div>
      </div>
    </div>
  )
}
