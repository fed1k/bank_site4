import React, { useState, createContext } from 'react'


export const context = createContext()

const GlobalContextProvider = ({ children }) => {
  const [amount, setAmount] = useState('')
  const [recipientCardNumber, setRecipientCardNumber] = useState('');
  return (
    <context.Provider value={{ amount, setAmount,recipientCardNumber,setRecipientCardNumber }}>
      {children}
    </context.Provider>
  )
}

export default GlobalContextProvider
