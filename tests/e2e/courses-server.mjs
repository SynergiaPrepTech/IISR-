/** The courses that the site's server reads during tests. Browser requests are answered in the tests. */
import { createServer } from "node:http";
const course = {
  id: "c1",
  title: "Research Methods",
  fee: 1500,
  summary: "Design a study and write it up.",
  level: "beginner",
  mode: "online",
  duration: "8 weeks",
  startDate: "2027-02-01",
  institute: { id: "i1", name: "Test Institute" },
  thumbnail: null,
};
const details = {
  ...course,
  description: "Week 1: sampling.\nWeek 2: surveys.",
  instructor: "Dr Guest",
  eligibility: "Graduates in any subject.",
  banner: null,
  instructors: [{ id: "p1", name: "Asha Rao", designation: "Professor", photo: null }],
  keyKnowledge: ["Design a survey"],
  importantNotes: ["Bring a laptop"],
  additionalDetails: [{ label: "Language", value: "English" }],
};
createServer((request, response) => {
  response.setHeader("Content-Type", "application/json");
  const id = request.url.split("/courses/")[1];
  if (id && id !== "c1") response.statusCode = 404;
  const data = id ? (id === "c1" ? details : null) : [course];
  response.end(JSON.stringify({ success: !id || id === "c1", message: "", data }));
}).listen(4010);
