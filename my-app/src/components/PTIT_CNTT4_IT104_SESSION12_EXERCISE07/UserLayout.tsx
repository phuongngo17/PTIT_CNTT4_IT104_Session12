import React from 'react'

export default function UserLayout() {
    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100vh" }}>
            {/* Header */}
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

            {/* Navigation */}
            <div
                style={{
                    backgroundColor: "#98999bff",
                    padding: "15px",
                    textAlign: "center",
                    fontWeight: "bold",
                }}
            >
                Navigation
            </div>

            <div style={{ flex: 1, display: "flex" }}>
                <div
                    style={{
                        width: "220px",
                        backgroundColor: "#0aa13dff",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "bold",
                    }}
                >
                    Menu
                </div>

                {/* Cart*/}
                <div
                    style={{
                        flex: 1,
                        backgroundColor: "#fef2f2",
                        padding: "20px",
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)", 
                        gap: "20px",
                    }}
                >
                    {Array.from({ length: 12 }).map((_, index) => (
                        <div
                            key={index}
                            style={{
                                backgroundColor: "white",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                fontWeight: "bold",
                                height: "180px",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                            }}
                        >
                            Cart
                        </div>
                    ))}
                </div>

                {/* Article bên phải */}
                <div
                    style={{
                        width: "220px",
                        backgroundColor: "#93c5fd",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        fontWeight: "bold",
                    }}
                >
                    Article
                </div>
            </div>
        </div>
    );
}
