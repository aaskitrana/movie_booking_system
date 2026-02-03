import React from 'react'
import Navbar from './components/Navbar.jsx'
import './index.css'

export default function App() {
	return (
		<>
			<Navbar />
			<main style={{padding: '2rem', maxWidth: 1100, margin: '0 auto'}}>
				<h1>Welcome to MovieBook</h1>
				<p>Use the navigation above to browse movies and manage bookings.</p>
			</main>
		</>
	)
}

