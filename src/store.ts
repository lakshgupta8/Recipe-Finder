import {
  legacy_createStore as createStore,
  applyMiddleware,
  combineReducers,
} from "redux";
import createSagaMiddleware from "redux-saga";
import recipeReducer from "./reducers";
import rootSaga from "./sagas/rootSaga";

const rootReducer = combineReducers({
  recipes: recipeReducer,
});

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  rootReducer,
  undefined,
  applyMiddleware(sagaMiddleware),
);

sagaMiddleware.run(rootSaga);

export type AppDispatch = typeof store.dispatch;

export default store;
