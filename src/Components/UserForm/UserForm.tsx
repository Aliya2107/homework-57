import { useState } from "react";
import type { User } from "../../types";

interface Props {
  onAddUser: (user: User) => void;
}

const UserForm = ({ onAddUser }: Props) => {
  const [userData, setUserData] = useState<User>({
    name: "",
    email: "",
    active: false,
    role: "user",
  });

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    onAddUser(userData);

    setUserData({
      name: "",
      email: "",
      active: false,
      role: "user",
    });
  };

  return (
    <form onSubmit={onSubmit} className="border p-3 rounded">
      <h3>Create User</h3>

      <input
        type="text"
        className="form-control mb-2"
        placeholder="Name"
        value={userData.name}
        onChange={(event) =>
          setUserData({ ...userData, name: event.target.value })
        }
      />

      <input
        type="email"
        className="form-control mb-2"
        placeholder="Email"
        value={userData.email}
        onChange={(event) =>
          setUserData({ ...userData, email: event.target.value })
        }
      />

      <select
        className="form-select mb-2"
        value={userData.role}
        onChange={(event) =>
          setUserData({ ...userData, role: event.target.value })
        }
      >
        <option value="user">User</option>
        <option value="editor">Editor</option>
        <option value="admin">Admin</option>
      </select>

      <div className="form-check d-flex align-items-center gap-2 mb-3">
        <input
          type="checkbox"
          className="form-check-input"
          id="active"
          checked={userData.active}
          onChange={(event) =>
            setUserData({ ...userData, active: event.target.checked })
          }
        />
        <label className="form-check-label" htmlFor="active">
          Active
        </label>
      </div>

      <button type="submit" className="btn btn-primary">
        Add user
      </button>
    </form>
  );
};

export default UserForm;
