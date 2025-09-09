import './App.css';
import { Article } from './components/Article/Articke';
import { GoproList } from './components/CoproList/GoproList';

function App() {
  return (
    <>
      <h1>This is list of all gopro camera</h1>
      <Article/>
      <GoproList/>
    </>
  );
}

export default App;
