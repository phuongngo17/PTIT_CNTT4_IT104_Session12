import React from 'react'
import ListCourse from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE01/ListCourse'
import Calculation from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE02/Calculation'
import UserInfo from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE03/UserInfo';
import ColorBox from "./components/PTIT_CNTT4_IT104_SESSION12_EXERCISE04/ColorBox";
import FormatName from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE05/FormatName';
import AdminIndex from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE06/AdminIndex';
import UserLayout from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE07/UserLayout';
import Bai8 from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE08/Bai8';
import TodoListIndex from './components/PTIT_CNTT4_IT104_SESSION12_EXERCISE09/TodoListIndex';
export default function App() {
  // let fullName: string = "Hồng";
  // let age: number = 30;
  // let isActive: boolean = true;
  // let student: string[] = ["Thu", "Hoa", "Hồng"];
  // let new_student = {
  //   name: "Minh Thu",
  //   age: 25,
  //   address: "Hà Nội"
  // }
  // let course: string[] = ["Python", "JS", "React", "C++"];
  // let scores = [
  //   { name: "Hồng Vân", math: 9 },
  //   { name: "Minh Huyền", math: 8 },
  //   { name: "Mạnh Huy", math: 7 }
  // ]

  return (
    <div>
      {/* <h2>Học ReactJS cơ bản</h2>
      <p>Họ và tên: {fullName}, Tuổi: {age}</p>

      <p>Danh sách sinh viên:</p>
      <ul>
        {student.map((sv, index) => (
          <li key={index}>{sv}</li>
        ))}
      </ul>

      <p>Thông tin sinh viên mới:</p>
      <p>Tên: {new_student.name}, Tuổi: {new_student.age}, Địa chỉ: {new_student.address}</p>

      <p>Danh sách các môn học:</p>
      <ul>
        {course.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <p>Điểm các bạn:</p>
      <ul>
        {scores.map((s, index) => (
          <li key={index}>{s.name}: {s.math}</li>
        ))}
      </ul> */}
      < ListCourse></ ListCourse>
      <Calculation></Calculation>
      <UserInfo></UserInfo>
      <ColorBox></ColorBox>
      <FormatName></FormatName>
      <AdminIndex></AdminIndex>
      <UserLayout></UserLayout>
      <Bai8></Bai8>
      <TodoListIndex></TodoListIndex>
    </div>

  )
}
