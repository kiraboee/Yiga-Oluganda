import test from "node:test";
import assert from "node:assert/strict";
import { lessons, topics } from "../lessons.js";

test("the learning path covers all six requested topics and three levels", () => {
  assert.deepEqual(new Set(lessons.map((lesson) => lesson.level)), new Set(["beginner", "intermediate", "advanced"]));
  assert.deepEqual(
    new Set(lessons.map((lesson) => lesson.topic)),
    new Set(["greetings", "numbers", "family", "food", "conversation", "grammar"])
  );
  assert.equal(topics.length, 6);
});

test("each lesson has bilingual copy, phrases, and a valid exercise answer", () => {
  for (const lesson of lessons) {
    assert.ok(lesson.title.en && lesson.title.lg, `${lesson.id} has bilingual title`);
    assert.ok(lesson.intro.en && lesson.intro.lg, `${lesson.id} has bilingual introduction`);
    assert.ok(lesson.phrases.length >= 4, `${lesson.id} has useful phrase content`);
    assert.ok(lesson.phrases.every((phrase) => phrase.lg && phrase.en && phrase.say), `${lesson.id} has phrase, meaning, and pronunciation`);
    assert.ok(lesson.question.options.includes(lesson.question.answer), `${lesson.id} exercise has a valid answer`);
    assert.equal(new Set(lesson.question.options).size, lesson.question.options.length, `${lesson.id} exercise options are unique`);
  }
});
