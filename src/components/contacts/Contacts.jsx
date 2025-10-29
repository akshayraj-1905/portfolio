import React from 'react'
import Video from '../home/Video'

const Contacts = () => {
  return (
    <div className="text-black">
      {/* Background video */}
      <div className="h-screen w-screen fixed top-0 left-0 -z-10">
        <Video />
      </div>

      {/* Transparent form centered */}
      <div className="h-screen w-screen flex justify-center items-center">
        <form
          action="https://formspree.io/f/xldwalez"
          method="POST"
          className="flex flex-col gap-4 bg-white/10 backdrop-blur-md p-8 rounded-2xl shadow-lg w-[90%] max-w-md border border-white/20"
        >
          <h2 className="text-2xl font-semibold text-center mb-2">Contact Us</h2>

          <label htmlFor="name" className="font-medium">
            Name
          </label>
          <input
            type="text"
            name="name"
            required
            className="p-2 rounded-md bg-transparent border border-black/40 focus:outline-none focus:ring-2 focus:ring-white/70"
          />

          <label htmlFor="email" className="font-medium">
            Email
          </label>
          <input
            type="email"
            name="email"
            required
            className="p-2 rounded-md bg-transparent border border-black/40 focus:outline-none focus:ring-2 focus:ring-white/70"
          />

          <label htmlFor="phone" className="font-medium">
            Contact Number
          </label>
          <input
            type="tel"
            name="phone"
            className="p-2 rounded-md bg-transparent border border-black/40 focus:outline-none focus:ring-2 focus:ring-white/70"
          />

          <label htmlFor="reason" className="font-medium">
            Reason for Contact
          </label>
          <textarea
            name="reason"
            rows="4"
            required
            className="p-2 rounded-md bg-transparent border border-black/40 focus:outline-none focus:ring-2 focus:ring-white/70"
          ></textarea>

          <button
            type="submit"
            className="mt-2 bg-white/20 hover:bg-white/30 border border-black/40 py-2 rounded-md font-semibold transition duration-200"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  )
}

export default Contacts
