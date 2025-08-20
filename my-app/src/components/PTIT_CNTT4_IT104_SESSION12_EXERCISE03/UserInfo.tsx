import React from 'react'

export default function Bai3() {
    let userName = {
        name: "Nguyễn Văn A",
        gender: "Nam",
        year: "06/03/2024",
        email: "nva@gmail.com",
        address:"Thanh xuân,Hà Nội"
    }
    return (
        <div>
            <h2>Thông tin cá nhân</h2>
          <p>Họ và tên: <b>{userName.name}</b></p>
          <p>Giới tính: <b>{userName.gender}</b></p>
          <p>Ngày sinh: <b>{userName.year}</b></p>
          <p>Email: <b>{userName.email}</b></p>
          <p>Địa chỉ: <b>{userName.address}</b></p>
    </div>
  )
}
