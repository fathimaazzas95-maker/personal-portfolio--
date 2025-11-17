import React from "react";

export default function Hobbies() {
  const hobbies = [
    { title: "Coding", desc: "Building small web apps and solving problems." },
    { title: "Reading", desc: "Technical blogs and sci-fi novels." },
    { title: "Gaming", desc: "Strategy and puzzle games to relax." }
  ];

  return (
    <section id="hobbies">
      <h2>Hobbies & Interests</h2>
      <ul>
        {hobbies.map((h, i) => (
          <li key={i}>
            <h3>{h.title}</h3>
            <p>{h.desc}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}