import type { AppProps } from 'next/app'
import React from 'react'
import 'tailwindcss/tailwind.css'
import Calculator from '../components/Calculator'

export default function App({ Component, pageProps }: AppProps) {
  if (pageProps.isCalculator) {
    return <Calculator />
  }

  return <Component {...pageProps} />
}