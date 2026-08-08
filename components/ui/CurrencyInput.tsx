'use client'

import { useState } from 'react'
import { Input } from './Input'

interface CurrencyInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'defaultValue'> {
  name: string
  defaultValue?: string | number
}

export function CurrencyInput({ name, defaultValue, onChange, ...props }: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState(() => {
    if (defaultValue !== undefined && defaultValue !== null) {
      return Number(defaultValue).toLocaleString('id-ID')
    }
    return ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Hanya izinkan angka
    const rawValue = e.target.value.replace(/\D/g, '')
    const formatted = rawValue ? parseInt(rawValue, 10).toLocaleString('id-ID') : ''
    setDisplayValue(formatted)
    
    if (onChange) {
      onChange(e)
    }
  }

  return (
    <>
      <Input
        type="text"
        value={displayValue}
        onChange={handleChange}
        {...props}
      />
      <input type="hidden" name={name} value={displayValue.replace(/\D/g, '')} />
    </>
  )
}
