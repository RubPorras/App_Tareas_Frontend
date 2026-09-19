/*import { useEffect } from 'react'
import { getUsers } from '../Services/Api'

function TestApi() {
  useEffect(() => {
    async function loadUsers() {
      const response = await getUsers()

      console.log('Status:', response.status)

      if (response.ok) {
        const data = await response.json()
        console.log('Users:', data)
      } else {
        console.log('Error:', response.status)
      }
    }

    loadUsers()
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        Prueba de API
      </h1>
    </div>
  )
}

export default TestApi*/