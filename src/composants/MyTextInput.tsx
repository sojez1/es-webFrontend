import React, { useId } from 'react'

type inputElementType ={
    label: string,
    name: string,
    value: string | number,
    onValueChange: (e: React.ChangeEvent<HTMLInputElement>) => void,
    required?: boolean
    type?:string
}

export default function MyTextInput({label, name, value, onValueChange, type="text", required=false}:inputElementType) {

    const champId = useId();
  return (
    <div className='form-floating mb-3 flex-fill'>
        
        <input className='form-control'
            name={name}
            value={value}
            onChange={onValueChange}
            placeholder={label}
            required={required}
            type={type}     
        
        />
        <label  className='form-label' htmlFor={champId}>{label} {required && <span className='text-danger'>*</span>}</label>

    </div>
  )
}
