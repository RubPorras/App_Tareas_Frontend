function CreateTaskForm({
  title,
  description,
  saving,
  onTitleChange,
  onDescriptionChange,
  onSubmit,
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 max-w-xl space-y-4 rounded-lg border border-gray-200 bg-white p-6 shadow-sm"
    >
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700"
        >
          Título
        </label>

        <input
          id="title"
          type="text"
          value={title}
          onChange={onTitleChange}
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-gray-700"
        >
          Descripción
        </label>

        <textarea
          id="description"
          value={description}
          onChange={onDescriptionChange}
          className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
          rows="4"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        {saving ? 'Guardando...' : 'Crear tarea'}
      </button>
    </form>
  )
}

export default CreateTaskForm