import { users, type User, type InsertUser, type Response, type InsertResponse } from "@shared/schema";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createResponse(response: InsertResponse): Promise<Response>;
  getAllResponses(): Promise<Response[]>;
  getResponsesByStudent(studentName: string): Promise<Response[]>;
  deleteResponse(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private responses: Map<number, Response>;
  private currentUserId: number;
  private currentResponseId: number;

  constructor() {
    this.users = new Map();
    this.responses = new Map();
    this.currentUserId = 1;
    this.currentResponseId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createResponse(insertResponse: InsertResponse): Promise<Response> {
    const id = this.currentResponseId++;
    const response: Response = { 
      id,
      studentName: insertResponse.studentName,
      tense: insertResponse.tense,
      writingQuestion: insertResponse.writingQuestion,
      speakingQuestion: insertResponse.speakingQuestion,
      writtenResponse: insertResponse.writtenResponse,
      transcription: insertResponse.transcription || "",
      audioData: insertResponse.audioData || null,
      createdAt: new Date()
    };
    this.responses.set(id, response);
    return response;
  }

  async getAllResponses(): Promise<Response[]> {
    return Array.from(this.responses.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getResponsesByStudent(studentName: string): Promise<Response[]> {
    return Array.from(this.responses.values())
      .filter(response => response.studentName === studentName)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async deleteResponse(id: number): Promise<boolean> {
    return this.responses.delete(id);
  }
}

export const storage = new MemStorage();
