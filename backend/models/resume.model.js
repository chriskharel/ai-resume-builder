import pool from "../config/db.js";

export const saveResume = async (userId, data) => {
  const { full_name, job_title, summary, skills, experience, education } = data;

  const [result] = await pool.query(
    `INSERT INTO resumes (user_id, full_name, job_title, summary, skills, experience, education)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, full_name, job_title, summary, skills, experience, education]
  );

  return { id: result.insertId };
};

export const getResumeByUser = async (userId) => {
  const [rows] = await pool.query("SELECT * FROM resumes WHERE user_id = ?", [userId]);
  return rows;
};
