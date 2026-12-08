function TodoItem({ id, activity, index, setActivityArr }) {
    function handleDelete() {
        setActivityArr((activities) => activities.filter((item) => item.id !== id))
    }

    return (
        <div className="flex justify-between">
        <p>{index + 1}.{activity}</p>
        <button className="text-red-500" onClick={handleDelete}>Delete</button>
        </div>
    )
}

export default TodoItem
