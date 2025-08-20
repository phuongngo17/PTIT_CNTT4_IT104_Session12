import React from 'react'

export default function ColorBox() {
    const colors = ["red", "blue", "green"];

  return (
        <div style={{ display: "flex", justifyContent: "center" }}>
            {colors.map((color) => (
                <div key={color} style={{ textAlign: "center", margin: "10px" }}>
                    <div
                        style={{
                          width: "200px",
                          height: "200px",
                          backgroundColor: color,
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          color: "white",
                          fontWeight: "bold",
                          fontSize: "20px",
                        }}
                    >
                      Box
                    </div>
                  <p>{color}</p>
                </div>
            ))}
        </div>
  )
}
