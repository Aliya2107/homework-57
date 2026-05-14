import type { User } from '../../types';
import UserItem from '../UserItem/UserItem';

interface Props {
  users: User[];
}

const Users = ({ users }: Props) => {
  return (
    <div className="border rounded p-3">
      <h3>Users</h3>
      {users.length === 0 ? (
        <p>No users yet</p>
      ) : (
        users.map((user, index) => <UserItem key={index} user={user} />)
      )}
    </div>
  )
};

export default Users;
