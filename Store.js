
//1)when you have only one reducer

// import { configureStore } from "@reduxjs/toolkit";
// import todoReducer from "./ReduxTodo-4.js/Slice"
// import { persistReducer, persistStore } from "redux-persist";
// import storage from 'redux-persist/lib/storage'
// // import storageSession from 'redux-persist/lib/storage/session'

// const persistConfig = {
//     key: 'root',
//     storage,
// }
// const persistedReducer = persistReducer(persistConfig, todoReducer)




// export const store = configureStore({
//     reducer: {
//         todoSlice: persistedReducer
//     }
// })

// export const persistor = persistStore(store)


//2) when you have multiple reducers



import { configureStore, combineReducers } from "@reduxjs/toolkit";
import todoReducer from "./ReduxTodo-4.js/Slice"
import { persistReducer, persistStore } from "redux-persist";
import storage from 'redux-persist/lib/storage'
import modalReducer from "./ModalComponent-5/SliceModal"
import routingReducer from "./RoutingModal.js-6/RoutingSlice"
// import storageSession from 'redux-persist/lib/storage/session'

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['todoSlice', 'modal', 'routing']
}




const rootReducer = combineReducers({

    todoSlice: todoReducer,
    modal: modalReducer,
    routing: routingReducer,

});

const persistedReducer = persistReducer(persistConfig, rootReducer)


export const store = configureStore({
    reducer: persistedReducer,  // use persisted reducer here
});

export const persistor = persistStore(store)







// import { configureStore, combineReducers } from "@reduxjs/toolkit";
// import todoReducer from "./ReduxTodo-4.js/Slice";
// import modalReducer from "./ModalComponent-5/SliceModal";
// import { persistReducer, persistStore } from "redux-persist";
// import storage from 'redux-persist/lib/storage';

// // 1️⃣ Combine reducers
// const rootReducer = combineReducers({
//     todoSlice: todoReducer,
//     modal: modalReducer
// });

// // 2️⃣ Configure persist
// const persistConfig = {
//     key: 'root',
//     storage,
//     whitelist: ['todoSlice', 'modal'] // persist both slices
// };

// // 3️⃣ Wrap combined reducer with persistReducer
// const persistedReducer = persistReducer(persistConfig, rootReducer);

// // 4️⃣ Create store
// export const store = configureStore({
//     reducer: persistedReducer
// });

// // 5️⃣ Create persistor
// export const persistor = persistStore(store);




