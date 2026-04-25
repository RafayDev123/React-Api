import React, { useEffect, useState } from 'react';
import { FaChevronDown, FaChevronUp, FaUsers } from 'react-icons/fa';

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openUsers, setOpenUsers] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    fetch('https://jsonplaceholder.typicode.com/users', {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch users');
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setError('');
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') {
          setError('Could not load users. Please try again.');
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const toggleUserDetails = (id) => {
    setOpenUsers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="container py-5 bg-slate-50 min-vh-100">
      <section className="text-center mb-5">
        <div className="d-inline-flex align-items-center gap-2 badge rounded-pill bg-primary shadow-sm py-2 px-4 mb-3">
          <FaUsers />
          <span>JSONPlaceholder Users</span>
        </div>
        <h1 className="display-5 fw-bold text-primary">API-powered Home Page</h1>
        <p className="lead text-secondary mx-auto" style={{ maxWidth: '720px' }}>
          This page fetches users from JSONPlaceholder without reloading. Each card shows the user's name, username and email, and a Show More button reveals the full details instantly.
        </p>
      </section>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger shadow-sm">{error}</div>
      ) : (
        <div className="row g-4">
          {users.map((user) => (
            <div key={user.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 rounded-4 overflow-hidden hover:-translate-y-1 transition-transform duration-300">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h5 className="card-title fw-bold mb-1">{user.name}</h5>
                      <p className="text-muted mb-1">@{user.username}</p>
                      <p className="text-secondary mb-0">{user.email}</p>
                    </div>
                    <span className="badge rounded-pill bg-secondary text-white">ID {user.id}</span>
                  </div>

                  <div className="mb-3">
                    <span className="badge bg-info text-dark me-2">Company</span>
                    <span className="badge bg-warning text-dark">{user.company?.name}</span>
                  </div>

                  {openUsers[user.id] && (
                    <div className="border rounded-4 p-3 bg-white shadow-sm mb-3">
                      <p className="mb-2">
                        <strong>Phone:</strong> {user.phone}
                      </p>
                      <p className="mb-2">
                        <strong>Website:</strong>{' '}
                        <a href={`https://${user.website}`} target="_blank" rel="noreferrer" className="text-decoration-none">
                          {user.website}
                        </a>
                      </p>
                      <p className="mb-2">
                        <strong>Address:</strong> {user.address?.suite}, {user.address?.street}, {user.address?.city} {user.address?.zipcode}
                      </p>
                      <p className="mb-0">
                        <strong>Company:</strong> {user.company?.name} — {user.company?.catchPhrase}
                      </p>
                    </div>
                  )}

                  <button
                    type="button"
                    className="btn btn-outline-primary w-100 d-flex justify-content-between align-items-center"
                    onClick={() => toggleUserDetails(user.id)}
                  >
                    <span>{openUsers[user.id] ? 'Hide details' : 'Show more'}</span>
                    {openUsers[user.id] ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
