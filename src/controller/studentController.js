import * as repo from "../repository/studentRepository.js";

export const addStudent = (req, res) => {
    const success = repo.addStudent(req.body);
    if (success) {
        return res.status(204).send()
    } else {
        return res.status(409).send()
    }
}

export const findStudent = (req, res) => {
    const student = repo.findStudent(+req.params.id);
    if (student) {
        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);
    } else {
        return res.status(404).send()
    }
}

export const updateStudent = (req, res) => {
    const newStudent = repo.updateStudent(req.body);
    if (newStudent) {
        const {id, ...studentWithoutID} = newStudent;
        return res.status(204).send()
    } else {
        return res.status(404).send()
    }
}

export const deleteStudent = (req, res) => {
    const delStudent = repo.deleteStudent(+req.params.id);
    if (delStudent) {
        return res.status(204).send()
    } else {
        return res.status(404).send()
    }
}

export const addScore = (req, res) => {
    const newScore = repo.addScore(req.body);
    if (newScore) {
        return res.status(204).send()
    } else {
        return res.status(404).send()
    }
}
export const findByName = (req, res) => {
    const student = repo.findByName(req.params.name);
    if (student) {
        const {password, ...studentWithoutPassword} = student;
        res.json(studentWithoutPassword);
    } else {
        return res.status(404).send()
    }
}

export const countByName = (req, res) => {
    const count = repo.countByName(req.params.name);
    if (count>0) {
        return res.status(200).json({count});
    } else {
        return res.status(404).send()
    }
}

export const findByMinScore = (req, res) => {
    const minScore = repo.findByMinScore();
    if (minScore.length>0) {
        return res.status(200).json(minScore);
    } else {
        return res.status(404).send()
    }
}