import { useState, useEffect } from "react";
import API from "../components/api";

function Task() {

    const [tasks, setTasks] = useState([]);
    const [editId, setEditId] = useState(null);

    const [form, setForm] = useState({
        title: "",
        description: "",
        status: "Pending"
    });

    const headers = {
        Authorization: `Bearer ${localStorage.getItem("token")}`
    };

    // GET
    const fetchTasks = async () => {
        try {
            const res = await API.get("/api/tasks/get", { headers });
            setTasks(res.data.tasks);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (editId) {
                await API.put(`/api/tasks/update/${editId}`, form, { headers });
            } else {
                await API.post("/api/tasks/create", form, { headers });
            }

            setForm({ title: "", description: "", status: "Pending" });
            setEditId(null);
            fetchTasks();

        } catch (err) {
            console.log(err);
        }
    };

    // EDIT
    const handleEdit = (task) => {
        setEditId(task._id);
        setForm({
            title: task.title,
            description: task.description,
            status: task.status
        });
    };

    // DELETE
    const handleDelete = async (id) => {
        if (window.confirm("Delete this task?")) {
            try {
                await API.delete(`/api/tasks/delete/${id}`, { headers });
                fetchTasks();
            } catch (err) {
                console.log(err);
            }
        }
    };

    return (
        <div className="p-8 bg-gray-100 min-h-screen">

            <h1 className="text-3xl font-bold mb-6">
                Task Management
            </h1>

            {/* FORM */}
            <form onSubmit={handleSubmit}
                className="bg-white p-6 rounded-xl shadow mb-8">

                <input
                    className="w-full border p-3 rounded mb-3"
                    placeholder="Task Title"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                    required
                />

                <textarea
                    className="w-full border p-3 rounded mb-3"
                    placeholder="Description"
                    value={form.description}
                    onChange={e => setForm({...form, description: e.target.value})}
                />

                <select
                    className="w-full border p-3 rounded mb-3"
                    value={form.status}
                    onChange={e => setForm({...form, status: e.target.value})}
                >
                    <option>Pending</option>
                    <option>In process</option>
                    <option>Completed</option>
                </select>

                <button className="bg-blue-600 text-white px-5 py-2 rounded">
                    {editId ? "Update Task" : "Add Task"}
                </button>

            </form>

            {/* DISPLAY TASKS */}
            <div className="grid md:grid-cols-3 gap-5">

                {tasks.map(task => (

                    <div key={task._id}
                        className="bg-white p-5 rounded-xl shadow">

                        <h2 className="text-xl font-bold">
                            {task.title}
                        </h2>

                        <p className="text-gray-600 my-3">
                            {task.description}
                        </p>

                        <p className="mb-4">
                            Status: {task.status}
                        </p>

                        <button
                            onClick={() => handleEdit(task)}
                            className="bg-yellow-500 text-white px-4 py-2 rounded mr-2">
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(task._id)}
                            className="bg-red-600 text-white px-4 py-2 rounded">
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default Task;