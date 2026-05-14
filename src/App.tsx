import {useState} from 'react';
import './App.css';
import UserForm from './Components/UserForm/UserForm';
import Users from './Components/Users/Users';
import type { User } from './types';

const App = () => {

  const [users, setUsers] = useState<User[]>([]);

   const addUser = (newUser: User) => {
    setUsers([...users, newUser]);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-4">
          <UserForm onAddUser={addUser} />
        </div>

        <div className="col-8">
          <Users users={users} />
        </div>
      </div>
    </div>
  );
};

export default App;