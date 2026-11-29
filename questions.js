export async function fetchQuizQuestions() {
  const response = await fetch(new URL("./data/questions.json", import.meta.url));

  if (!response.ok) {
    throw new Error("퀴즈 데이터를 불러오지 못했습니다.");
  }

  const questions = await response.json();

  if (!Array.isArray(questions) || questions.length < 10) {
    throw new Error("퀴즈 데이터가 부족하거나 형식이 올바르지 않습니다.");
  }

  return questions;
}
