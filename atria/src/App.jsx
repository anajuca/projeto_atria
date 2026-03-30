import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import roblox_noob from './assets/roblox_noob.png'
import roblox_icon from './assets/roblox_icon.png'
import roblox_icon_atual from './assets/roblox_icon_atual.jpg'
import instagram_icon from './assets/instagram_icon.png'
import './App.css'

function App() {

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={roblox_noob} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Noob</h1>
          <p>
          Noob is an internet slang term used to describe a new or inexperienced player. It usually means "newbie," which, in this sense, is an inexperienced person in a particular activity. After a long time of use, the misspelled newb became its own word. To this day, people are constantly confusing "noob" with "newb" (a shortened version of the word "newbie"), claiming that it means a new or inexperienced player, but that is not usually the intention of the user of the word.
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
        <img src={roblox_icon} width="45" height="45" />
          <h2>Roblox</h2>
          <p>Roblox is an online game platform and game creation system developed by Roblox Corporation that allows users to program and play games created by themselves or other users. It was created by David Baszucki and Erik Cassel in 2004, and released to the public in 2006. As of February 2025, the platform has reported an average of 85.3 million daily active users. According to the company, their monthly player base includes half of all American children under the age of 16.</p>
          <ul>
            <li>
              <a href="https://www.roblox.com/pt" target="_blank">
                <img src={roblox_icon_atual} width="20" height="20"/>
                Go to website
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
        <img src={instagram_icon} width="40" height="40"/>
          <h2>Socials</h2>
          <p>Stay connected with Roblox by following them on social media!</p>
          <ul>
            <li>
              <a href="https://x.com/Roblox" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
