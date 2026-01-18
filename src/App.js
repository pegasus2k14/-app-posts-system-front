import "bootstrap/dist/css/bootstrap.min.css";
import Navigation from "./layouts/Navigation";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Container } from "react-bootstrap";
import Signin from "./pages/Signin";
import Posts from "./pages/Post";
import store from "./store";
import { Provider } from "react-redux";
import checkFortoken from "./helpers/checkFortoken";
import UserPosts from "./pages/UserPosts";
import PrivateRoute from "./utils/PrivateRoute";
import SignUp from "./pages/SignUp";
import PostDetails from "./pages/PostDetails";
import { ToastContainer} from "react-toastify";
import "react-toastify/dist/ReactToastify.css"
import NewPost from "./pages/NewPost";
//Moment Global Config
import moment from "moment";
import 'moment/locale/es'
import 'react-confirm-alert/src/react-confirm-alert.css'; // Import css
import EditPost from "./pages/editPost";
moment.locale('es')

checkFortoken();

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div>
          <Navigation></Navigation>
        </div>
        <Container>
          <ToastContainer></ToastContainer>
          <Routes>
            <Route exact path="/" Component={Posts}></Route>
            <Route exact path="/signin" Component={Signin}></Route>
            <Route exact path="/signup" Component={SignUp}></Route>
            <Route exact path="/post/:id" Component={PostDetails}></Route>
            <Route element={<PrivateRoute />}>
              <Route path="/posts" element={<UserPosts />}/>
            </Route>
            <Route element={<PrivateRoute/>}>
              <Route path="/newPost" Component={NewPost}></Route>
            </Route>
            <Route element={<PrivateRoute/>}>
              <Route path="/editpost/:id" Component={EditPost}></Route>
            </Route>
          </Routes>
        </Container>
      </Router>
    </Provider>
  );
}

export default App;
