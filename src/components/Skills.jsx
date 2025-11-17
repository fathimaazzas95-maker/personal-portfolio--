import React from "react";

export default function Skills() {
  const skills = ["JavaScript (ES6+)", "React + Vite", "Node.js & Express"];

  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul>
        {skills.map((s, i) => <li key={i}>{s}</li>)}
      </ul>
    </section>
  );
}