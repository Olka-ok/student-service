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

export const updateStudent = ({id, name, password}) => {
    if (!student.has(id)) {
        return false;
    }
    const followingStudent = student.get(id);
    if (name) {
        followingStudent.name = name;
    }
    if (password) {
        followingStudent.password = password;
    }
    student.set(id, followingStudent);
    return true;
};

export const deleteStudent = id => student.delete(id);

export const addScore = ({id,examName, score}) => {
    if (!student.has(id)) {
        return false;
    }

    const studentScore = student.get(id);
    if (!studentScore) {
        studentScore.score = [];
    }
    studentScore.score.push({examName, score});
    student.set(id, studentScore);
    return true;
};

export const findByName = (name) => {
    for (const n of student.values()) {
        if (n.name === name) {
            return n;
        }
    }
};

export const countByName = (name) => {
    const allStudents = Array.from(student.values());
    let count = 0;
    for (const student of allStudents) {
        if (student.name === name) {
            count++
        }
    } return count;
}

export const findByMinScore = (score) => {
    const allStudents = Array.from(student.values());
    const allMinScore = Math.min(...allStudents.map(s => s.score));
    const minScoreStudents = allStudents.filter(s => s.score === allMinScore);
    return minScoreStudents;
}
