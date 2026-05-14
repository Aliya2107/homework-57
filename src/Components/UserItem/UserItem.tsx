import type { User } from "../../types";

interface Props {
  user: User;
}

const UserItem = ({ user }: Props) => {
  return (
    <div className="card mb-2 p-3">
      <div className="card-body">
        <h5>{user.name}</h5>
        <p className="mb-1">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="mb-1">
          <strong>Role:</strong> {user.role}
        </p>
        <p className="mb-0">
          <strong>Status:</strong> {user.active ? "Active" : "Inactive"}
        </p>
      </div>
    </div>
  );
};

export default UserItem;
