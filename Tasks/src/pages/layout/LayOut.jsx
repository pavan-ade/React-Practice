import React, { createContext } from 'react'
import Header from '../header/Header'
import { useState, useEffect } from 'react'
import axios from 'axios'
import { Outlet } from 'react-router-dom'

const LayOut = () => {
  return (
    <div>
        <h1>Layout</h1>
        <Header />
        <Outlet />
    </div>
  )
}

export default LayOut;
