require("dotenv").config()



const express = require("express")

const app = express()

app.use(express.json())

let students = [
    {id: 1, f_name: "Gideon", l_name: "Faruk"},
    {id: 2, f_name: "Lawal", l_name: "Musa"},
    {id: 3, f_name: "Garba", l_name: "Buba"}
]

app.get('/students', (req,res) => {
    res.json(students)
})


app.post('/students', (req,res) => {
    const {f_name, l_name} = req.body;
    if (!f_name || !l_name) {
        return res.status(400).json({error: "first and last name are required"})
    }
    const new_student = {id: students.length +1, ...req.body};
    students.push(new_student)
    res.status(201).json(new_student) 
})

app.patch('/students/:id', (req, res) => {
     const id = parseInt(req.params.id);
     const update_student = students.find(t => t.id === id);
     if(!update_student) 
        return res.status(404).json({error: "Student not found"}) 
    Object.assign(update_student, req.body);
    res.status(200).json(update_student);
});

app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const totalStudents = students.length;

    students = students.filter(t =>t.id !=id);
    if (students.length === totalStudents) {
        return res.status(404).json({Info: "Student information not found"})
    };
    

    res.status(200).json({message: "Student information deleted successfully"})
})



app.get('/students/:id', (req,res) => {
    const id = parseInt(req.params.id)

    const student = students.find(t =>t.id === id)

    if(!student) {
        return res.status(404).json({error:"Student record not available"})
    } 

    res.json(student)
})

PORT = process.env.PORT 
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})
