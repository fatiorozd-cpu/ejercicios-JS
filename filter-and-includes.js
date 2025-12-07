let student1Courses = ['Math', 'English', 'Programming'];
let student2Courses = ['Geography', 'Spanish', 'Programming'];

let commonCourses = student1Courses.filter (course =>{
    return student2Courses.some(common =>{
        return course.toLowerCase().includes(common.toLowerCase());
    });
});

console.log(commonCourses)