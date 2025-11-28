import { useSelector } from 'react-redux';
import './App.css';
import HeaderComponent from './Header/HeaderComponent';
import RoutersComponent from './Header/RoutersComponent';
import LightRays from './ReactBitsComponents/LightRays/LightRays';
import LiquidEther from './ReactBitsComponents/LiquidEther/LiquidEther';
import LinearIndeterminate from './MUI_Components/Loader/LinearIndeterminate';

function App() {
  const {loading} = useSelector(state => state.admin)
  const {isLoading} = useSelector(state => state.authentication)
  return (
      <>
        {(loading || isLoading)? <LinearIndeterminate /> : ""}
        <HeaderComponent />
        <main>
          <RoutersComponent />
        </main>
    </>
  );
}

export default App;
