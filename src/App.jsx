import { useEffect, useState } from 'react'
import { Box, Button, Card, CardContent, CardMedia, Dialog, DialogContent, DialogTitle, TextField, Typography } from '@mui/material';
import './App.css'
import Swipe from './swip'
import axios from 'axios'
import DropDown from './DropDawn'
import Header from './header';
import Back from './assets/0b73245cb21e4b18084fb81ddcb3ad4fb00878e3.png'
import googlePlay from './assets/8619e277fe55e59dd45633c908779ad11546574d.png'
import appStore from './assets/dba3e8a87fcd04f635b9a4b48ae46914e8573cf9.png'
import Section1 from './section1';
import Section3 from './section3';
import Swipers from './swipers'
import Section4 from './section4'
import Section5 from './section5'
import Section6 from './section6'
import Section7 from './section7'
import Section8 from './section8'
import Section9 from './section9'
import Section10 from './section10'
import Section11 from './section11'
import Footer from './footer'

function App() {
  return (
    <>
      <Header />
      <Section1 />
      <Swipers />
      <Section3 />
      <Section4 />
      <Section5 />
      <Section6 />
      <Section7 />
      <Section8 />
      <Section9 />
      <Section10 />
      <Section11 />
      <Footer />
    </>
  )
}

export default App
