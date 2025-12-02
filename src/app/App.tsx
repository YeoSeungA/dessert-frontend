import { DessertList } from '../features/desserts/components/DessertList';
import './App.css'; // 기본 CSS 파일 import

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Desert Finder</h1>
      <p>백엔드 API 호출 결과:</p>
      <DessertList />
    </div>
  );
}

export default App;