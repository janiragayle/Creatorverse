import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import CreatorForm from '../components/CreatorForm';
import { getCreator, updateCreator } from '../services/creator';

export default function EditCreator() {
  const { id } = useParams();
  const nav = useNavigate();

  const [initial, setInitial] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const data = await getCreator(id);
        setInitial(data);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  async function handleSubmit(values) {
    try {
      setSubmitting(true);
      const updated = await updateCreator(id, values);  // ✅ await result
      if (!updated?.id) throw new Error('Update did not return a row');
      nav(`/creators/${updated.id}`);                   // ✅ go back to detail
    } catch (e) {
      alert('Failed to update: ' + e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return <p>Loading...</p>;
  if (err) return <p style={{ color: 'red' }}>Error: {err}</p>;
  if (!initial) return <p>Creator not found.</p>;

  return (
    <>
      <h1>Edit Creator</h1>
      <CreatorForm initialValues={initial} onSubmit={handleSubmit} submitting={submitting} />
    </>
  );
}
