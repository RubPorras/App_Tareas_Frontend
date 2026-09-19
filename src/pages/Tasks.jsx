import { useEffect, useState } from 'react'
import { createTask, getTasks, updateTask, deleteTask, getErrorMessage } from '../Services/Api'
import TaskCard from '../components/TaskCard'
import CreateTaskForm from '../components/CreateTaskForm'
import { useAuth } from '../Context/AuthContext'

function Tasks() {
  const { role } = useAuth()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [editingTask, setEditingTask] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function loadTasks() {
    setLoading(true)

    const response = await getTasks()

    console.log('Status:', response.status)

    if (response.ok) {
      const data = await response.json()
      console.log('Tasks:', data)
      setTasks(data.items)
      setError('')
    } else {
      setError(getErrorMessage(response.status))
    }

    setLoading(false)
  }

  useEffect(() => {
    loadTasks()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setSaving(true)

    const response = await createTask({
      title,
      description: description || null,
    })

    console.log('Create status:', response.status)

    if (response.ok) {
      setTitle('')
      setDescription('')
      await loadTasks()
    } else {
      setError(getErrorMessage(response.status))
    }

    setSaving(false)
  }
  
  async function handleUpdate(event) {
    event.preventDefault()

    setError('')
    setSaving(true)

    const response = await updateTask(editingTask.id, {
      title: editingTask.title,
      description: editingTask.description || null,
      isCompleted: editingTask.isCompleted,
    })

    console.log('Update status:', response.status)

    if (response.ok) {
      setEditingTask(null)
      await loadTasks()
    } else {
      setError(getErrorMessage(response.status))
    }

    setSaving(false)
  }

  function handleEditChange(event) {
    const { name, value, type, checked } = event.target

    setEditingTask((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function handleDelete(id) {
    setError('')
    setDeleting(true)

    const response = await deleteTask(id)

    console.log('Delete status:', response.status)

    if (response.ok) {
      await loadTasks()
    } else {
      setError(getErrorMessage(response.status))
    }

    setDeleting(false)
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">
        Mis tareas
      </h1>

      {role === 'Admin' && (
        <div className="mt-4 rounded-lg border border-blue-200 bg-blue-50 p-4">
          <h2 className="font-semibold text-blue-800">
            Panel de administrador
          </h2>

          <p className="mt-1 text-sm text-blue-700">
            Tienes permisos de administrador.
          </p>
        </div>
      )}

      {error && (
        <div className="mt-4 rounded-md bg-red-100 p-3 text-red-700">
          {error}
          
        </div>
      )}

      <CreateTaskForm
        title={title}
        description={description}
        saving={saving}
        onTitleChange={(event) => setTitle(event.target.value)}
        onDescriptionChange={(event) => setDescription(event.target.value)}
        onSubmit={handleSubmit}
      />

      <div className="mt-8 space-y-3">
        {loading ? (
          <p className="text-gray-500">Cargando tareas...</p>
          ) : (
            tasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                editingTask={editingTask}
                saving={saving}
                onEdit={setEditingTask}
                onCancel={() => setEditingTask(null)}
                onChange={handleEditChange}
                onSave={handleUpdate}
                deleting={deleting}
                onDelete={handleDelete}
              />
          ))
        )}
      </div>
    </div>
  )
}

export default Tasks