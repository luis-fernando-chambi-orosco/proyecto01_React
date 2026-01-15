import React, { useState } from 'react'

export const Form = ({ agregar }) => {
    const [text, settext] = useState('')

    const envio = (e) => {
        e.preventDefault()
        agregar(text)
        console.log(text)
        settext('')
    }
    return (
        <form onSubmit={envio}>
            <input type="text"
                placeholder='Escribe algo'
                value={text}
                onChange={e => { settext(e.target.value) }} />
            <button>Enviar</button>
        </form>
    )
}
