//permite combinar varios reducers como uno solo
import { combineReducers } from "redux";
import authReducer from "./authReducer";
import UserPostReducer from "./UserPostReducer";

//Exportamos todos los reducers combindos
export default combineReducers({
    auth: authReducer,
    posts: UserPostReducer
});




