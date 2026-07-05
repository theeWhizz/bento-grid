import React from 'react'
import './App.scss'
import  AIContent  from "./assets/images/illustration-ai-content.webp";
import  CreatePost  from "./assets/images/illustration-create-post.webp";
import  FiveStars  from "./assets/images/illustration-five-stars.webp";
import  MultiplePlatforms  from "./assets/images/illustration-multiple-platforms.webp";
import  ConsistentSchedule  from "./assets/images/illustration-consistent-schedule.webp";
import  SchedulePosts  from "./assets/images/illustration-schedule-posts.webp";
import  GrowFollowers  from "./assets/images/illustration-grow-followers.webp";
import  AudienceGrowth  from "./assets/images/illustration-audience-growth.webp";

function App() {
  return (
    <div className="app">

      {/* push this to the right */}
      {/* Social Media */}
      <div className="social-media-container">
        <div className="social-media-container-content">
          <div className="social-media-header">
            <div className="social-media-header-title">
              <h1>Social Media <span id='social-media-id'>10x</span> <br /> <span id='social-media-id-last'>Faster</span> with AI</h1>
              <img src={FiveStars} alt="Five stars rating" />
              <p>Over 4,000 5-star reviews</p>
            </div>
            <div className="social-media-header-actions">
              <div className='manage'>
                <img src={MultiplePlatforms} alt="Manage" />
                <h2>Manage multiple accounts and platforms.</h2>
              </div>
              <div className='maintain'>
                <h2>Maintain a consistent posting schedule.</h2>
                <div>
                  <img src={ConsistentSchedule} alt="Maintain" />
                </div>
              </div>
            </div>
          </div>
          <div className='social-media-schedule'>
            <h2>Schedule to social media.</h2>
            <img src={SchedulePosts} alt="Schedule" />
            <p>Optimize post timings to publish content at the perfect time for your audience.</p>
          </div>
        </div>

        {/* Followers */}
        <div className="followers-container">
          <div className="followers-section">
            <img src={GrowFollowers} alt="Followers" />
            <h2>Grow followers with non-stop content.</h2>
          </div>
          <div className="followers-count">
            <h2>56%</h2>
            <p>faster audience growth</p>
            <img src={AudienceGrowth} alt="Audience Growth" />
          </div>
        </div>
      </div>

      {/* Creation */}
      {/* push this to the left */}
      <div className="creation-container">
        <div className="creation-container-section-first">
          <h2>Create and Reschedule content <span>quicker.</span></h2>
          <img src={CreatePost} alt="Create Post" />
        </div>
        <div className="creation-container-section-last">
          <h2>Write your content using AI.</h2>
          <img src={AIContent} alt="AI Content" />
        </div>
      </div>
    </div>
  )
}

export default App