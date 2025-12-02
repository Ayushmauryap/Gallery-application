import React from 'react'

const Card = (props) => {
  return (
    <div>
      <div>
        <a href={props.elem.url} target='black'>
          <div className='h-40 w-44 overflow-hidden bg-white rounded-xl' >
        <img className='h-full w-full object-cover ' src={props.elem.download_url} alt="" />
      </div>
      <h2 className='font-bo text-lg'>{props.elem.author}</h2>
        </a>
      </div>
    </div>
  )
}

export default Card
