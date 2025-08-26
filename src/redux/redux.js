import { combineReducers, legacy_createStore } from "redux"
import data from "../assets/data"

export const addTocart = ( options, quantity, id ) => {
    return {
        type: 'addTocart',
        payload : { options, quantity, id }
    }
}

export  const removeFromCart = (id) => {
    return{
        type : 'removeFromCart',
        payload : { id }
    }
}

const cartReducer = ( state = [] , action ) => {
    switch ( action.type ){
        case 'addTocart':
            return    [...state, action.payload]
        case 'removeFromCart':
            return state.filter((el) => action.payload.id !== el.id)
        default : return state 
    }
}

const menuReducer = ( state = data.menu, action ) => {
    return state 
}

const rootReducer = combineReducers({ cartReducer, menuReducer}) 
export const store = legacy_createStore(rootReducer)