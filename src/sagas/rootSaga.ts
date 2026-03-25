import { all, fork } from "redux-saga/effects";
import watchRecipes from "./recipeSaga";

export default function* rootSaga() {
  yield all([fork(watchRecipes)]);
}
