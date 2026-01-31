import UserForm from "./components/Forms/UserForm";
import MultiProgressBar from "./components/Progress/MultiProgressBar";
import SearchList from "./components/Search/SearchList";
import CountdownTimer from "./components/Timer/CountdownTimer";
import TodoApp from "./components/Todo/TodoApp";

function App() {
  return (
    <div className="container" >
      <h1 style={{textAlign:"center"}}>Vasundharaa Geo Technologies Pvt Assignment</h1>
      <h3 style={{textAlign: "center"}}>Multi Tasks Assignment </h3>
      <TodoApp />
      <UserForm />
      <MultiProgressBar />
      <CountdownTimer />
      <SearchList />
    </div>
  );
}

export default App;