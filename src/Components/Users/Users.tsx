import type {User} from '../../types';
import UserItem from '../UserItem/UserItem';

interface Props {
  users: User[];
}

const Users = ({users}: Props) => {
  return (
    <div>
      <h3>Users</h3>

      {users.map((user, index) => (
        <UserItem key={index} user={user} />
      ))}
    </div>
  );
};

export default Users;