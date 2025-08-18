import { useEffect, useState } from "react";
import { toSafeUrl } from "../utils/url";

export default function CreatorForm({ initialValues, onSubmit, submitting }) {
  const [form, setForm] = useState({
    name: "",
    imageURL: "",
    description: "",
    instagram: "",
    tiktok: "",
    linkedin: "",
    website: "",
  });

  useEffect(() => {
    if (initialValues) {
      setForm({
        name: initialValues.name || "",
        imageURL: initialValues.imageURL || "",
        description: initialValues.description || "",
        instagram: initialValues.instagram || "",
        tiktok: initialValues.tiktok || "",
        linkedin: initialValues.linkedin || "",
        website: initialValues.website || "",
      });
    }
  }, [initialValues]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const values = { ...form };

    // Normalize URLs if provided; keep them optional
    values.instagram = toSafeUrl(values.instagram);
    values.tiktok    = toSafeUrl(values.tiktok);
    values.linkedin  = toSafeUrl(values.linkedin);
    values.website   = toSafeUrl(values.website);

    await onSubmit(values);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} required />
      </label>

      <label>
        Image URL
        <input name="imageURL" type="url" value={form.imageURL} onChange={handleChange} placeholder="https://…" />
      </label>

      <label>
        Description
        <textarea name="description" rows={5} value={form.description} onChange={handleChange} />
      </label>

      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend>Socials (optional)</legend>

        <label>
          Instagram
          <input name="instagram" type="url" value={form.instagram} onChange={handleChange} placeholder="https://instagram.com/…" />
        </label>

        <label>
          TikTok
          <input name="tiktok" type="url" value={form.tiktok} onChange={handleChange} placeholder="https://tiktok.com/@…" />
        </label>

        <label>
          LinkedIn
          <input name="linkedin" type="url" value={form.linkedin} onChange={handleChange} placeholder="https://linkedin.com/in/…" />
        </label>

        <label>
          Website
          <input name="website" type="url" value={form.website} onChange={handleChange} placeholder="https://…" />
        </label>
      </fieldset>

      <button className="btn" type="submit" disabled={submitting}>
        {submitting ? "Saving…" : "Save"}
      </button>
    </form>
  );
}
