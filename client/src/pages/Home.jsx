import { useEffect, useState } from "react"

function Home() {
  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    fetch("http://localhost:8000/api/test")
      .then(res => res.json())
      .then(data => setMessage(data.message))
      // .catch(err => setMessage("Error connecting to backend"))
  }, [])

  return (
    <div className="flex items-center justify-center h-[80vh]">
      <h2 className="text-3xl font-semibold">
        {message}
      </h2>
    </div>
  )
}

export default Home