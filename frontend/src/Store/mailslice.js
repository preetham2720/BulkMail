import { createSlice } from "@reduxjs/toolkit"

const mailSlice = createSlice({
    name: "mail",

    initialState: {
        subject: "",
        recipientlist: [],
        body: "",
    },

    reducers:{
        setrecipient: (state,action) => {
            state.recipientlist = action.payload;
        },

        setsubject: (state,action) => {
            state.subject = action.payload
        },

        setbody: (state,action) => {
            state.body = action.payload
        },

        setclear: (state) => {
            return {
                subject: "",
                recipientlist: [],
                body: "",
            }

        }
    }
})

export default mailSlice.reducer
export const {setrecipient,setsubject,setbody,setclear} = mailSlice.actions