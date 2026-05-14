import UserForm from './Components/UserForm/UserForm';
import Users from './Components/Users/Users';

const App = () => {
  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-4">
          <UserForm />
        </div>

        <div className="col-8">
          <Users />
        </div>
      </div>
    </div>
  );
};

export default App;
