import React from 'react'

export default function Bai8() {
    const data = [
        { id: 1, name: "Nguyễn Văn A",year:"21/03/1961",gender:"Nam",address:"New york" },
        { id: 2, name: "Trần Thị B", year: "11/02/1990",gender:"Nữ",address:"London" },
        
    ];

    return (
        <div style={{ padding: "20px", border: "none", }}>
            <h2 style={{ marginBottom: "10px" }}>Danh sách người dùng</h2>
            <table
                style={{
                    width: "100%",
                    borderCollapse: "collapse",
                }}
            >
                <thead>
                    <tr style={{ backgroundColor: "#f2f2f2"}}>
                        <th style={thStyle}>ID</th>
                        <th style={thStyle}>Họ và tên</th>
                        <th style={thStyle}>Ngày sinh</th>
                        <th style={thStyle}>Giới tính</th>
                        <th style={thStyle}>Địa chỉ</th>
                        <th style={thStyle}>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {data.map((user) => (
                        <tr key={user.id}>
                            <td style={tdStyle}>{user.id}</td>
                            <td style={tdStyle}>{user.name}</td>
                            <td style={tdStyle}>{user.year}</td>
                            <td style={tdStyle}>{user.gender}</td>
                            <td style={tdStyle}>{user.address}</td>
                            <td style={tdStyle}>
                                <button style={btnEdit}>Sửa</button>
                                <button style={btnDelete}>Xóa</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const thStyle: React.CSSProperties = {
    border: "none",
    padding: "10px",
    textAlign: "left",
    opacity:0.5
    
};

const tdStyle: React.CSSProperties = {
    border: "none",
    padding: "10px",
};

const btnEdit: React.CSSProperties = {
    marginRight: "8px",
    padding: "5px 10px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
};

const btnDelete: React.CSSProperties = {
    padding: "5px 10px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
};

