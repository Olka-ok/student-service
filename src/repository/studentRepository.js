import { Student } from "../model/student.js";

const student = new Map(); //ключ id student знаяение student
export const addStudent = ({id, name, password}) => {
    if (student.has(id)) {
        return false;
    }
    student.set(id, new Student(id, name, password));
    return true;
}

export const findStudent = id => student.get(id);
