function TaskCard({ task, editingTask, onEdit, onCancel, onChange, onSave, onDelete, saving, deleting }) {
  const isEditing = editingTask?.id === task.id

  if (isEditing) {
    return (
      <form
        onSubmit={onSave}
        className="rounded-lg border border-blue-200 bg-white p-4 shadow-sm"
      >
        <div>
          <label
            htmlFor={`title-${task.id}`}
            className="block text-sm font-medium text-gray-700"
          >
            Título
          </label>

          <input
            id={`title-${task.id}`}
            name="title"
            type="text"
            value={editingTask.title}
            onChange={onChange}
            required
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor={`description-${task.id}`}
            className="block text-sm font-medium text-gray-700"
          >
            Descripción
          </label>

          <textarea
            id={`description-${task.id}`}
            name="description"
            value={editingTask.description ?? ''}
            onChange={onChange}
            rows="4"
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>

        <div className="mt-4 flex items-center gap-2">
          <input
            id={`completed-${task.id}`}
            name="isCompleted"
            type="checkbox"
            checked={editingTask.isCompleted}
            onChange={onChange}
          />

          <label
            htmlFor={`completed-${task.id}`}
            className="text-sm font-medium text-gray-700"
          >
            Completada
          </label>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700">
            {saving ? 'Guardando...' : 'Guardar'}
          </button>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-md bg-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
          >
            Cancelar
          </button>

          <button
            type="button"
            onClick={() => {
              const confirmed = window.confirm(
                '¿Seguro que deseas eliminar esta tarea?'
              )

              if (confirmed) {
                onDelete(task.id)
              }
            }}
            disabled={deleting}
            className="rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
            {deleting ? 'Eliminando...' : 'Eliminar'}
          </button>
        </div>
      </form>
    )
  }

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">
            {task.title}
          </h2>

          {task.description && (
            <p className="mt-1 text-sm text-gray-600">
              {task.description}
            </p>
          )}

          <p className="mt-1 text-sm text-gray-500">
            ID: {task.id}
          </p>
        </div>

        <span
          className={
            task.isCompleted
              ? 'rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700'
              : 'rounded-full bg-yellow-100 px-3 py-1 text-sm font-medium text-yellow-700'
          }
        >
          {task.isCompleted ? 'Completada' : 'Pendiente'}
        </span>
      </div>

      <button
        type="button"
        onClick={() => onEdit(task)}
        className="mt-4 rounded-md bg-gray-200 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-300"
      >
        Editar
      </button>
    </div>
  )
}

export default TaskCard