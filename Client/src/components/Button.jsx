import React from 'react'
import { Link} from 'react-router-dom'


const Button = ({to,onClick,type,label}) => {
  const renk = 'bg-green-600 flex flex-col items-center text-white p-2 rounded-md w-32   text-start,justify-center';

  return  to? (
   <Link to={to} className={renk}>{label}</Link>
    ):(
    <button type={type || "button"} onClick={onClick} className={renk}>
      {label}
    </button>
      )
    
}

export default Button