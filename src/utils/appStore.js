import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import feedReduccr from "./feedSlice";
import ConnectionReducer from "./ConnectionSlice";
import requestReduce from "./requestSlice";

const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReduccr,
    connection: ConnectionReducer,
    requests: requestReduce,
  },
});

export default appStore;
