import { useEffect, useMemo, useState } from 'react';
import {
  getUsers,
  createUser,
  updateUser,
  deleteUser,
} from '../api/userApi';
import './Users.css';

const initialForm = {
  name: '',
  email: '',
};

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState(initialForm);
  const [editingUserId, setEditingUserId] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [search, setSearch] = useState('');
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [apiOnline, setApiOnline] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const isEditing = editingUserId !== null;

  const fetchUsers = async () => {
    setError(null);
    setLoading(true);

    try {
      const data = await getUsers();

      setUsers(Array.isArray(data) ? data : []);
      setApiOnline(true);
    } catch (err) {
      console.error(err);
      setApiOnline(false);

      setError(
        'No fue posible conectarse con la API. Verifica que el backend esté ejecutándose.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      darkMode ? 'dark' : 'light'
    );
  }, [darkMode]);

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return users;
    }

    return users.filter((user) => {
      const name = user.name?.toLowerCase() || '';
      const email = user.email?.toLowerCase() || '';

      return name.includes(query) || email.includes(query);
    });
  }, [users, search]);

  const onChange = (event) => {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  };

  const parseBackendError = (err) => {
    if (err?.errors?.length) {
      return (
        err.errors.map((item) => item.msg).join(' • ') ||
        'Error de validación'
      );
    }

    if (err?.message) {
      return err.message;
    }

    return 'Ocurrió un error inesperado.';
  };

  const showTemporaryMessage = (setter, message) => {
    setter(message);

    window.setTimeout(() => {
      setter(null);
    }, 3000);
  };

  const resetForm = () => {
    setForm(initialForm);
    setEditingUserId(null);
  };

  const onSubmit = async (event) => {
    event.preventDefault();

    const cleanName = form.name.trim();
    const cleanEmail = form.email.trim();

    if (!cleanName || !cleanEmail) {
      showTemporaryMessage(setError, 'Completa todos los campos.');
      return;
    }

    setSubmitting(true);
    setError(null);
    setSuccess(null);

    try {
      if (isEditing) {
        const updatedUser = await updateUser(editingUserId, {
          name: cleanName,
          email: cleanEmail,
        });

        setUsers((previousUsers) =>
          previousUsers.map((user) =>
            user.id === editingUserId
              ? { ...user, ...updatedUser }
              : user
          )
        );

        showTemporaryMessage(
          setSuccess,
          'Usuario actualizado correctamente.'
        );
      } else {
        const newUser = await createUser({
          name: cleanName,
          email: cleanEmail,
        });

        setUsers((previousUsers) => [newUser, ...previousUsers]);

        showTemporaryMessage(
          setSuccess,
          'Usuario creado correctamente.'
        );
      }

      setApiOnline(true);
      resetForm();
    } catch (err) {
      console.error(err);
      setApiOnline(false);
      showTemporaryMessage(setError, parseBackendError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (user) => {
    setEditingUserId(user.id);

    setForm({
      name: user.name,
      email: user.email,
    });

    setError(null);
    setSuccess(null);

    document
      .querySelector('#dashboard')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    resetForm();
  };

  const openDeleteModal = (user) => {
    setUserToDelete(user);
  };

  const closeDeleteModal = () => {
    if (!deleting) {
      setUserToDelete(null);
    }
  };

  const handleDelete = async () => {
    if (!userToDelete) {
      return;
    }

    setDeleting(true);
    setError(null);
    setSuccess(null);

    try {
      await deleteUser(userToDelete.id);

      setUsers((previousUsers) =>
        previousUsers.filter(
          (user) => user.id !== userToDelete.id
        )
      );

      if (editingUserId === userToDelete.id) {
        resetForm();
      }

      setUserToDelete(null);
      setApiOnline(true);

      showTemporaryMessage(
        setSuccess,
        'Usuario eliminado correctamente.'
      );
    } catch (err) {
      console.error(err);
      setApiOnline(false);
      showTemporaryMessage(setError, parseBackendError(err));
    } finally {
      setDeleting(false);
    }
  };

  const getInitials = (name = '') => {
    return name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('');
  };

  return (
    <div className="appShell">
      <header className="topBar">
        <a href="#top" className="brand">
          RC
        </a>

        <nav className="topActions">
          <a
            href="https://github.com/Rode91"
            target="_blank"
            rel="noreferrer"
            className="headerLink"
          >
            GitHub
          </a>

          <button
            type="button"
            className="themeButton"
            onClick={() =>
              setDarkMode((previous) => !previous)
            }
            aria-label="Cambiar tema"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
        </nav>
      </header>

      <main id="top" className="container">
        <section className="hero">
          <div className="heroContent">
            <span className="heroEyebrow">
              Rossana Castillo
            </span>

            <h1 className="pageTitle">
              User Management
              <span> System</span>
            </h1>

            <p className="pageSubtitle">
              Full-stack CRUD application developed with React,
              Node.js, Express and MySQL.
            </p>

            <div className="heroActions">
              <a href="#dashboard" className="primaryLink">
                View project
              </a>

              <a
                href="https://github.com/Rode91/react-github-practice"
                target="_blank"
                rel="noreferrer"
                className="secondaryLink"
              >
                View repository
              </a>
            </div>
          </div>

          <div className="heroVisual" aria-hidden="true">
            <div className="codeWindow">
              <div className="codeTop">
                <span />
                <span />
                <span />
              </div>

              <pre>
{`const stack = {
  frontend: "React",
  backend: "Node.js",
  database: "MySQL"
};`}
              </pre>
            </div>
          </div>
        </section>

        <section className="statsGrid">
          <article className="statCard">
            <span className="statLabel">
              Registered users
            </span>
            <strong>{users.length}</strong>
            <small>Total database records</small>
          </article>

          <article className="statCard">
            <span className="statLabel">API status</span>

            <div className="statusValue">
              <span
                className={`statusDot ${
                  apiOnline
                    ? 'statusOnline'
                    : 'statusOffline'
                }`}
              />

              <strong>
                {apiOnline ? 'Online' : 'Offline'}
              </strong>
            </div>

            <small>
              {apiOnline
                ? 'Backend connected'
                : 'Backend unavailable'}
            </small>
          </article>

          <article className="statCard">
            <span className="statLabel">Technology</span>
            <strong>Full Stack</strong>
            <small>React + Express + MySQL</small>
          </article>
        </section>

        <section id="dashboard" className="dashboardGrid">
          <article className="card formCard">
            <div className="sectionHeading">
              <span className="sectionEyebrow">
                {isEditing ? 'Edit record' : 'New record'}
              </span>

              <h2>
                {isEditing
                  ? 'Edit user'
                  : 'Create a user'}
              </h2>

              <p>
                {isEditing
                  ? 'Modifica los datos del usuario seleccionado.'
                  : 'Ingresa los datos para registrar un nuevo usuario.'}
              </p>
            </div>

            <form
              onSubmit={onSubmit}
              className="form"
              noValidate
            >
              <div className="field">
                <label className="label" htmlFor="name">
                  Name
                </label>

                <div className="inputWrapper">
                  <span
                    className="inputIcon"
                    aria-hidden="true"
                  >
                    👤
                  </span>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Rossana Castillo"
                    value={form.name}
                    onChange={onChange}
                    className="input"
                    autoComplete="name"
                    maxLength={80}
                    required
                  />
                </div>
              </div>

              <div className="field">
                <label className="label" htmlFor="email">
                  Email
                </label>

                <div className="inputWrapper">
                  <span
                    className="inputIcon"
                    aria-hidden="true"
                  >
                    ✉
                  </span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="rossana@email.com"
                    value={form.email}
                    onChange={onChange}
                    className="input"
                    autoComplete="email"
                    maxLength={120}
                    required
                  />
                </div>
              </div>

              <div className="formActions">
                <button
                  type="submit"
                  disabled={
                    submitting ||
                    !form.name.trim() ||
                    !form.email.trim()
                  }
                  className="btnPrimary"
                >
                  {submitting
                    ? isEditing
                      ? 'Saving changes...'
                      : 'Creating user...'
                    : isEditing
                      ? 'Save changes'
                      : 'Create user'}
                </button>

                {isEditing && (
                  <button
                    type="button"
                    className="btnCancel"
                    onClick={handleCancelEdit}
                    disabled={submitting}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </article>

          <article className="card usersCard">
            <div className="listHeader">
              <div>
                <span className="sectionEyebrow">
                  Database
                </span>

                <h2 className="listTitle">
                  Registered users ({filteredUsers.length})
                </h2>
              </div>

              <button
                type="button"
                onClick={fetchUsers}
                disabled={submitting || loading}
                className="btnSecondary"
              >
                {loading ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>

            <div className="searchWrapper">
              <span aria-hidden="true">⌕</span>

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search by name or email..."
                className="searchInput"
              />
            </div>

            <div className="usersContent">
              {loading ? (
                <div className="statusState">
                  <div
                    className="spinner"
                    aria-hidden="true"
                  />
                  <p>Loading users...</p>
                </div>
              ) : filteredUsers.length === 0 ? (
                <div className="emptyState">
                  <div className="emptyIcon">U</div>

                  <h3>
                    {search
                      ? 'No matching users'
                      : 'No users yet'}
                  </h3>

                  <p>
                    {search
                      ? 'Prueba con otro nombre o correo.'
                      : 'Los usuarios registrados aparecerán en esta sección.'}
                  </p>
                </div>
              ) : (
                <ul className="list">
                  {filteredUsers.map((user) => (
                    <li
                      key={user.id}
                      className="listItem"
                    >
                      <div className="avatar">
                        {getInitials(user.name) || 'U'}
                      </div>

                      <div className="userInfo">
                        <span className="name">
                          {user.name}
                        </span>

                        <span className="email">
                          {user.email}
                        </span>
                      </div>

                      <div className="userActions">
                        <button
                          type="button"
                          className="actionButton editButton"
                          onClick={() => handleEdit(user)}
                          aria-label={`Editar a ${user.name}`}
                          title="Edit user"
                        >
                          ✎
                        </button>

                        <button
                          type="button"
                          className="actionButton deleteButton"
                          onClick={() =>
                            openDeleteModal(user)
                          }
                          aria-label={`Eliminar a ${user.name}`}
                          title="Delete user"
                        >
                          🗑
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        </section>

        <footer className="projectFooter">
          <p>Developed by Rossana Castillo</p>

          <div className="technologyList">
            <span>React</span>
            <span>Node.js</span>
            <span>Express</span>
            <span>MySQL</span>
          </div>
        </footer>
      </main>

      <div className="toastArea" aria-live="polite">
        {success && (
          <div className="toast toastSuccess">
            {success}
          </div>
        )}

        {error && (
          <div className="toast toastError">
            {error}
          </div>
        )}
      </div>

      {userToDelete && (
        <div
          className="modalOverlay"
          role="presentation"
          onMouseDown={closeDeleteModal}
        >
          <div
            className="modalCard"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-title"
            onMouseDown={(event) =>
              event.stopPropagation()
            }
          >
            <div className="modalIcon">!</div>

            <h2 id="delete-title">Delete user?</h2>

            <p>
              Esta acción eliminará permanentemente a:
            </p>

            <div className="deleteUserPreview">
              <div className="avatar">
                {getInitials(userToDelete.name) || 'U'}
              </div>

              <div className="userInfo">
                <span className="name">
                  {userToDelete.name}
                </span>

                <span className="email">
                  {userToDelete.email}
                </span>
              </div>
            </div>

            <div className="modalActions">
              <button
                type="button"
                className="modalCancelButton"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="modalDeleteButton"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete user'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Users;


