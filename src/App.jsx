// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";

import Layout from "./components/Layout";
import ShowCreators from "./pages/ShowCreators";
import AddCreator from "./pages/AddCreator";
import ViewCreator from "./pages/ViewCreator";
import EditCreator from "./pages/EditCreator";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<ShowCreators />} />

        <Route path="/creators/new" element={<AddCreator />} />

        <Route path="/creators/:id" element={<ViewCreator />} />

        <Route path="/creators/:id/edit" element={<EditCreator />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
