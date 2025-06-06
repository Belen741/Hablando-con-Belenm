import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const responses = pgTable("responses", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull(),
  tense: text("tense").notNull(),
  writingQuestion: text("writing_question").notNull(),
  speakingQuestion: text("speaking_question").notNull(),
  writtenResponse: text("written_response").notNull(),
  transcription: text("transcription").default(""),
  audioData: text("audio_data"), // Base64 encoded audio
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const topicResponses = pgTable("topic_responses", {
  id: serial("id").primaryKey(),
  studentName: text("student_name").notNull(),
  courseId: integer("course_id").notNull(),
  topicName: text("topic_name").notNull(),
  question: text("question").notNull(),
  transcription: text("transcription").default(""),
  audioData: text("audio_data"), // Base64 encoded audio
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertResponseSchema = createInsertSchema(responses).pick({
  studentName: true,
  tense: true,
  writingQuestion: true,
  speakingQuestion: true,
  writtenResponse: true,
  transcription: true,
  audioData: true,
});

export const insertTopicResponseSchema = createInsertSchema(topicResponses).pick({
  studentName: true,
  courseId: true,
  topicName: true,
  question: true,
  transcription: true,
  audioData: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertResponse = z.infer<typeof insertResponseSchema>;
export type Response = typeof responses.$inferSelect;
export type InsertTopicResponse = z.infer<typeof insertTopicResponseSchema>;
export type TopicResponse = typeof topicResponses.$inferSelect;
