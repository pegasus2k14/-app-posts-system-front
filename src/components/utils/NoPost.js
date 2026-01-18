import React from 'react'
import nada from  '../../assets/undraw_no-data_ig65.svg'

export default function NoPost() {
  return (
    <div className='no-post-component'>
        <div className='post-image-container'>
            <object type='image/svg+xml' data={nada}>
                Error al cargar SVG
            </object>
            <p>No hay post publicos disponibles.</p>
        </div>
        
    </div>
  )
}
