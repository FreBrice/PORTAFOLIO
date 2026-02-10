import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'

export default function NotFound() {
  return (
   <div className="min-h-screen flex items-center justify-center bg-dark">
      <div className="text-center max-w-md p-8">
        <h1 className="text-9xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-3xl font-bold text-light mb-4">Página no encontrada</h2>
        <p className="text-gray-400 mb-8">
          Lo sentimos, la página que estás buscando no existe o ha sido movida.
        </p>
        <Link to="/">
          <Button variant="primary" size="lg">
            Volver al Inicio
          </Button>
        </Link>
      </div>
    </div>
  )
}
