import React from 'react'

export default function bai6() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "500px" }}>
      {/* Header trên cùng */}
      <header
        style={{
          backgroundColor: "#d1d5db",
          padding: "15px",
          textAlign: "center",
          fontWeight: "bold",
        }}
      >
        Header
      </header>

      <div style={{ flex: 1, display: "flex" }}>
        {/* Menu bên trái */}
        <div
          style={{
            width: "220px",
            backgroundColor: "#1e3a8a",
            color: "white",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
          }}
        >
          Menu
        </div>

        {/* Main + Footer bên phải */}
        <div style={{ flex: 1, backgroundColor: "#f3f4f6", padding: "15px", display: "flex", flexDirection: "column" }}>
          {/* Main */}
          <main
            style={{
              flex: 1,
              margin: "10px",
              backgroundColor: "white",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "bold",
            }}
          >
            Main
          </main>

          {/* Footer */}
          <footer
            style={{
              backgroundColor: "#cbd5e1",
              padding: "15px",
              textAlign: "center",
              fontWeight: "bold",
            }}
          >
            Footer
          </footer>
        </div>
      </div>
    </div>
  );
}
