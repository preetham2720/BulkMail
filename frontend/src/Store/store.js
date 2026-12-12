import { configureStore } from "@reduxjs/toolkit"
import mailslice from "./mailslice"

const store = configureStore({
    reducer:{
        mailslice
    }
})

export default store