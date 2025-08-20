import React from 'react'

export default function bai1() {
    let student:string[] = ["HTML", "CSS", "JavaScript", "ReactJS"];

  return (
    <div>
          <h1>Danh sách khóa học</h1>
          <ol>
              {student.map((item, index) => {
                  return <li key={index}>{item}</li>
              })}
         </ol>
    </div>
  )
}
