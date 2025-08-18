// src/pages/AddCreator.jsx
import { useState } from "react";
import CreatorForm from "../components/CreatorForm";
import { useNavigate } from "react-router-dom";
import { createCreator } from "../services/creator";

export default function AddCreator() {
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(values) {
    try {
      setSubmitting(true);
      const created = await createCreator(values);
      if (!created?.id) throw new Error("Create did not return an id");
      navigate(`/creators/${created.id}`);
    } catch (e) {
      alert(`Failed to create creator: ${e.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="form-container">
      <h1>Add Creator</h1>
      <CreatorForm onSubmit={handleSubmit} submitting={submitting} />
    </section>
  );
}
