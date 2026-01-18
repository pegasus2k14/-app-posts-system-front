import { legacy_createStore as createStore, applyMiddleware } from "redux";
//Sirve para usar las devtools en el navegador
import { composeWithDevTools } from "@redux-devtools/extension"; 
import { thunk } from "redux-thunk";
import rootReducer from './reducers'   

//Creamos el midleware
const middleware = [thunk]

//Creamos el store
const store = createStore(
   rootReducer,
   composeWithDevTools(applyMiddleware(...middleware))

);

//Exportamos el store para poder usarlo en la aplicacion
export default store;