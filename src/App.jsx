import Contacts from "./Contacts.jsx";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./Navigation/layout.jsx";
import AddContact from "./AddContact.jsx";
import DeleteContact from "./DeleteContact.jsx";
// import Contacts from "./Contacts.jsx";

const Home = () => <p>Welcome.</p>;
const UpdateContact = () => <p>(PUT) Update contact screen (coming soon)</p>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout title="Phone Contacts App">
              <Home />
              <Contacts />
            </Layout>
          }
        />
        <Route
          path="/contacts"
          element={
            <Layout title="Contacts List">
              <Contacts />
            </Layout>
          }
        />
        <Route
          path="/add"
          element={
            <Layout title="Add Contact">
              <AddContact />
            </Layout>
          }
        />
        <Route
          path="/delete"
          element={
            <Layout title="Delete Contact">
              <DeleteContact />
            </Layout>
          }
        />
        <Route
          path="/update"
          element={
            <Layout title="Update Contact">
              <UpdateContact />
            </Layout>
          }
        />
        {/* default */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
