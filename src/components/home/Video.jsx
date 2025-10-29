import React from 'react'
import herovideo from '../../assets/herovideo.mp4'

const Video = () => {
  return (
    <div className='h-full w-full'>
        <video className='h-full w-full object-cover' autoPlay loop muted src={herovideo}></video>
    </div>
  )
}

export default Video