import { useState } from 'react'

function Like() {
  const [like, setLike] = useState(0)
  const [deslike, setDeslike] = useState(0)

  return (
    <>
    <button onClick={() => setLike( like + 1)}>Curtir</button>
    <p>{like}</p>

    <button onClick={() => setDeslike( deslike + 1)}>Descurtir</button>
    <p>{deslike}</p>
    </>
  )
}

export default Like