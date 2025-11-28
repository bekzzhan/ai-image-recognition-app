import {Provider} from "react-redux";
import AppContent from "./components/AppContent/AppContent";
import {store} from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
