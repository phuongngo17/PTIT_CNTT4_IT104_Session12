import React from 'react'

export default function Bai2() {
    const add = (a: number, b: number): number => a + b;
    const subtract = (a: number, b: number): number => a - b;
    const multiply = (a: number, b: number): number => a * b;
    const divide = (a: number, b: number): number => b !== 0 ? a / b : NaN;
    const a = 10;
    const b = 10
  return (
      <div>
          <h2>Danh sách kết quả</h2>
          <ul>
              <li>{a} + {b} = {add(a, b)}</li>
              <li>{a} - {b} = {subtract(a, b)}</li>
              <li>{a} * {b} = {multiply(a, b)}</li>
              <li>{a} / {b} = {divide(a,b)}</li>
          </ul>
    </div>
  )
}
