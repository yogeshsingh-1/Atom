// Home.js
import { useRecoilState } from 'recoil';
import { userAtom } from '../atoms/userAtoms';

const Home = ()=> {
  const [user, setUser] = useRecoilState(userAtom);

  return (
    <div>
      <h1>Hello, {user}</h1>
      <button onClick={() => setUser('Yogesh')}>Change Name</button>
    </div>
  );
}
export default Home;


// mount the home component in app.jsx
