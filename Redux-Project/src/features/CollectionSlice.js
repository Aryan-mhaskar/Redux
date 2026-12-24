import { createSlice } from "@reduxjs/toolkit";
import { toast, Zoom } from 'react-toastify';
const initialState = {
    item: JSON.parse(localStorage.getItem('Collection')) || []
}
const CollectionSlice = createSlice({
    name: 'collection',
    initialState: initialState,
    reducers: {
        addCollection: (state, actions) => {
            const alreadyExists = state.item.find(
                item => item.id === actions.payload.id
            )
            if (!alreadyExists) {
                state.item.push(actions.payload)
                localStorage.setItem('Collection', JSON.stringify(state.item))
            }
        },
        removeCollection: (state, actions) => {
            state.item=state.item.filter(
                (item) => item.id !== actions.payload
            )
            localStorage.setItem('Collection', JSON.stringify(state.item))
        },
        clearCollection: (state) => {
            state.item = []
            localStorage.removeItem('collection')
        },
        addedToast: () => {
            toast.success('Added To Collection!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Zoom,
            });
        },
        removeToast: () => {
            toast.error('Removed from Collection!', {
                position: "top-center",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Zoom,
            });
        }
    }
})

export const { addCollection, removeCollection, clearCollection, addedToast, removeToast } = CollectionSlice.actions
export default CollectionSlice.reducer