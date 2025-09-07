import { useState } from "react";

export default function AddProjectForm({ onAdd }) {
  const [titleInput, setTitleInput] = useState("");
  const [descriptionInput, setDescriptionInput] = useState("");
  const [imageUrlInput, setImageUrlInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const title = titleInput.trim();
    if (title === "") return;

    onAdd({
      title,
      description: descriptionInput.trim() || "Couldn't think of anything. I suck.",
      imageUrl: imageUrlInput.trim(),
    });

    setTitleInput("");
    setDescriptionInput("");
    setImageUrlInput("");
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <label htmlFor="title" className="label">Title</label>
      <input
        id="title"
        className="input"
        value={titleInput}
        onChange={(event) => setTitleInput(event.target.value)}
      />

      <label htmlFor="description" className="label">Description</label>
      <textarea
        id="description"
        className="textarea"
        rows={4}
        value={descriptionInput}
        onChange={(event) => setDescriptionInput(event.target.value)}
      />

      <label htmlFor="imageUrl" className="label">Image URL (optional)</label>
      <input
        id="imageUrl"
        className="input"
        value={imageUrlInput}
        placeholder="https://…/image.jpg"
        onChange={(event) => setImageUrlInput(event.target.value)}
      />

      <button className="btn">Add</button>
    </form>
  );
}