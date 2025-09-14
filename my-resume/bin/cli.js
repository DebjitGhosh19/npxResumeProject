#!/usr/bin/env node

const fs = require("fs");
// import fs from "fs";
// import path from "path";
const path = require("path");

const resumePath = path.join(__dirname, "../resume.json");
const resume = JSON.parse(fs.readFileSync(resumePath, "utf8"));

console.log("========================================");
console.log(`        ${resume.name}'s Resume`);
console.log("========================================");
console.log(`Email   : ${resume.email}`);
console.log(`Phone   : ${resume.phone}`);
console.log(`GitHub  : ${resume.github}`);
console.log(`LinkedIn: ${resume.linkedin}`);
console.log("----------------------------------------");

// Skills
console.log("Skills:");
for (const [category, skills] of Object.entries(resume.skills)) {
  console.log(`- ${category}: ${skills.join(", ")}`);
}
console.log("----------------------------------------");

// Education
console.log("Education:");
for (const [level, edu] of Object.entries(resume.education)) {
  if (edu.CGPA) {
    console.log(
      `- ${level}: ${edu.course} | CGPA: ${edu.CGPA} | Duration: ${edu.duration}`
    );
  } else {
    console.log(`- ${level}: ${edu.course} | Duration: ${edu.duration}`);
  }
}
console.log("----------------------------------------");

// Projects
console.log("Projects:");
resume.projects.forEach((project, i) => {
  console.log(`${i + 1}. ${project.name}`);
  console.log(`   Link: ${project.link}`);
  console.log(`   Desc: ${project.description}`);
});
console.log("========================================");
