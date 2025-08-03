import React from 'react'
import Page from './page'
import { LocomotiveScrollProvider } from 'react-locomotive-scroll'
import LocomotiveScroll from 'locomotive-scroll';
const locomotiveScroll = new LocomotiveScroll();
import "./App.css"


export default function App() {
  return (
    <div id='main'>
      <Page/>
      <Page/>
      <Page/>
    </div>
  )
}
