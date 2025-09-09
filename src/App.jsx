import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function Header() {
  return <h1>Welcome to Kyra’s React Page 🎉</h1>;
}

function AboutMe({ name, hobby }) {
  return <p>I’m learning React in 14 days. Let’s gooo! 🚀 Hi, I’m Kyra. I love coding!</p>;
}

function Quotes({ text }) {
  return (
  <>
  <h2>My Fave Quotes</h2>
  <p>“Be yourself; everyone else is already taken.”</p>
  <p>"Be the change that you wish to see in the world.”</p>
  <p>"Today's good mood is sponsored by coffee" </p>
</>
  )
}

function Footer() {
  return <small>© 2025 Kyra Kendall</small>;
}

export default function App() {
  return (
    <div>
      <Header />
      <AboutMe name="Kyra" hobby="designing graphics" />
      <Quotes name="Quotes" />
      <Footer />
    </div>
  );
}

