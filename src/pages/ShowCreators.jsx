import { useEffect, useState } from 'react';
import { listCreators, deleteCreator } from '../services/creator';
import Card from '../components/Card';

export default function ShowCreators() {
  const [creators, setCreators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);


  useEffect(() => {
    (async () => {
      try {
        const rows = await listCreators();
        setCreators(rows || []);
      } catch (e) {
        setErr(e.message);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  async function handleDelete(id) {
    if (!confirm('Delete this creator?')) return;
    try {
      await deleteCreator(id);
      setCreators(prev => prev.filter(c => c.id !== id));
    } catch (e) {
      alert('Failed to delete: ' + e.message);
    }
  }

  if (loading) return <p>Loading…</p>;
  if (err) return <p style={{color:'red'}}>Error: {err}</p>;

  if (creators.length === 0) {
    return <p>No creators yet — click “Add Creator”.</p>;
  }

  return (
    <section className="grid">
      {creators.map(c => (
        <Card key={c.id} creator={c} onDelete={handleDelete} />
      ))}
    </section>
  );
}
