import axios from "axios";
import { useState } from "react";

const TodoForm = () => {
  const [title, setTittle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const todoData = { title, description };

    setLoading(true);

    await axios.post("http://localhost:4000/api/v1/createTodos", todoData);

    setLoading(false);
  };
  return (
    <div className="w-1/3 h-fit p-6 mx-auto ">
      <form
        className=" w-full h-fit flex flex-col gap-4"
        onSubmit={handleSubmit}
      >
        <div className="w-full h-fit flex flex-col gap-2">
          <label className="w-full text-blue-950">Title</label>
          <input
            type="text"
            name="title"
            value={title}
            onChange={(e) => setTittle(e.target.value)}
            placeholder="Title"
            className="w-full p-4 border border-gray-300 rounded-md"
          />
        </div>

        <div className="w-full h-fit flex flex-col gap-2">
          <label className="w-full text-blue-950">Description</label>
          <textarea
            name="text-area"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description here."
            className="w-full h-fit p-4 border border-gray-300 rounded-md"
          ></textarea>
        </div>

        <button
          type="submit"
          className="w-full h-fit py-2 flex items-center justify-center bg-blue-500 text-white rounded-md"
          disabled={loading}
        >
          {loading ? "Creating Todo..." : "Create Todo"}
        </button>
      </form>
    </div>
  );
};

export default TodoForm;
