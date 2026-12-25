"use server";
export async function addStudent(formData){
    const name = formData.get("name");
    const age = formData.get("age");

    console.log(name, age);
}