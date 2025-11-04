import { ADDTODO, DELETETODO, UPDATETODO } from "./types"

export function addTodoAction(param) {
 return { type: ADDTODO, payload: param }
}

export function updateTodoAction(param){
 return { type: UPDATETODO, payload: param }
}

export function deleteTodoAction(param){
 return { type: DELETETODO, payload: param }
}