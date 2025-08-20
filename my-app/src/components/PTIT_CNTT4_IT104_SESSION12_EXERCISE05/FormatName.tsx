import React from 'react'

export default function Bai5() {
    interface User{
        firstName: string;
        lastName: string;
    }
    const user:User = {
        firstName: "Nguyễn Văn",
        lastName:"Nam",
    }
    const formatName = (user: User): string =>{
        return `${user.firstName} ${user.lastName}`
    };
  return (
      <div>
          <b>Họ và tên: {formatName(user)}</b>
    </div>
  )
}
